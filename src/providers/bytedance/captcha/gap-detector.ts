// src/providers/bytedance/captcha/gap-detector.ts
/// <reference lib="dom" />
/**
 * Canvas 缺口检测器
 *
 * 在浏览器页面内用 Canvas API 实现模板匹配，替代 Python OpenCV。
 * 算法: 灰度化 → Sobel 边缘 → 归一化互相关模板匹配。
 */
import type { Page } from 'puppeteer-core'

/** 缺口检测结果 */
export interface GapResult {
  /** 原始图片坐标系下的缺口 X（像素） */
  gap_x_raw: number
  /** 显示坐标系下的缺口 X（像素，已按 displayWidth 缩放） */
  gap_x_display: number
  /** 最佳匹配得分（归一化互相关，-1 ~ 1） */
  best_score: number
}

/**
 * 在浏览器页面内检测滑块缺口位置
 * @param page puppeteer Page
 * @param bgUrl 背景图 URL
 * @param pieceUrl 拼图块 URL
 * @param displayWidth 显示宽度（用于换算显示坐标，默认 340）
 */
export async function detectGap(
  page: Page,
  bgUrl: string,
  pieceUrl: string,
  displayWidth: number = 340,
): Promise<GapResult> {
  return await page.evaluate(
    async (bgUrl, pieceUrl, displayWidth) => {
      // ===== 加载图片（先试直接加载，失败则 fetch 转 blob） =====
      const loadImg = (url: string): Promise<HTMLImageElement> =>
        new Promise((resolve, reject) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = () => {
            // fallback: fetch as blob
            fetch(url)
              .then((r) => r.blob())
              .then((blob) => {
                const objUrl = URL.createObjectURL(blob);
                const i2 = new Image();
                i2.onload = () => {
                  URL.revokeObjectURL(objUrl);
                  resolve(i2);
                };
                i2.onerror = reject;
                i2.src = objUrl;
              })
              .catch(reject);
          };
          img.src = url;
          setTimeout(() => reject(new Error('img timeout')), 12000);
        });

      const bgImg = await loadImg(bgUrl);
      const pieceImg = await loadImg(pieceUrl);

      // ===== 提取灰度+alpha =====
      const extractData = (img: HTMLImageElement) => {
        const c = document.createElement('canvas');
        c.width = img.width;
        c.height = img.height;
        const ctx = c.getContext('2d')!;
        ctx.drawImage(img, 0, 0);
        const d = ctx.getImageData(0, 0, img.width, img.height).data;
        const gray = new Float32Array(img.width * img.height);
        const alpha = new Uint8Array(img.width * img.height);
        for (let i = 0; i < gray.length; i++) {
          const r = d[i * 4],
            g = d[i * 4 + 1],
            b = d[i * 4 + 2];
          gray[i] = 0.299 * r + 0.587 * g + 0.114 * b;
          alpha[i] = d[i * 4 + 3];
        }
        return { gray, alpha, width: img.width, height: img.height };
      };

      const bg = extractData(bgImg);
      const piece = extractData(pieceImg);

      // ===== Sobel 边缘检测 =====
      const sobel = (data: Float32Array, w: number, h: number) => {
        const out = new Float32Array(w * h);
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const i = y * w + x;
            const gx =
              -data[(y - 1) * w + (x - 1)] -
              2 * data[y * w + (x - 1)] -
              data[(y + 1) * w + (x - 1)] +
              data[(y - 1) * w + (x + 1)] +
              2 * data[y * w + (x + 1)] +
              data[(y + 1) * w + (x + 1)];
            const gy =
              -data[(y - 1) * w + (x - 1)] -
              2 * data[(y - 1) * w + x] -
              data[(y - 1) * w + (x + 1)] +
              data[(y + 1) * w + (x - 1)] +
              2 * data[(y + 1) * w + x] +
              data[(y + 1) * w + (x + 1)];
            out[i] = Math.sqrt(gx * gx + gy * gy);
          }
        }
        return out;
      };

      const bgEdge = sobel(bg.gray, bg.width, bg.height);
      const pieceEdge = sobel(piece.gray, piece.width, piece.height);

      // ===== 归一化互相关模板匹配 =====
      // 只在 piece 的非透明区域计算
      let bestX = 0;
      let bestScore = -Infinity;
      const maxX = bg.width - piece.width;

      // 预计算 piece 的统计量（固定值）
      let pSum = 0,
        pSqSum = 0,
        pCount = 0;
      for (let y = 0; y < piece.height; y++) {
        for (let x = 0; x < piece.width; x++) {
          if (piece.alpha[y * piece.width + x] > 30) {
            const v = pieceEdge[y * piece.width + x];
            pSum += v;
            pSqSum += v * v;
            pCount++;
          }
        }
      }
      const pMean = pSum / pCount;
      const pStd = Math.sqrt(pSqSum / pCount - pMean * pMean);

      for (let dx = 0; dx <= maxX; dx++) {
        let dotProd = 0;
        let bSum = 0,
          bSqSum = 0;

        for (let y = 0; y < piece.height; y++) {
          const bgRow = (y + 0) * bg.width + dx; // y偏移=0（同行匹配）
          const pRow = y * piece.width;
          for (let x = 0; x < piece.width; x++) {
            if (piece.alpha[pRow + x] > 30) {
              const b = bgEdge[bgRow + x];
              const p = pieceEdge[pRow + x];
              dotProd += b * p;
              bSum += b;
              bSqSum += b * b;
            }
          }
        }

        const bMean = bSum / pCount;
        const bStd = Math.sqrt(bSqSum / pCount - bMean * bMean);
        const denom = bStd * pStd * pCount;
        if (denom > 0) {
          const score = (dotProd - pCount * bMean * pMean) / denom;
          if (score > bestScore) {
            bestScore = score;
            bestX = dx;
          }
        }
      }

      const scale = displayWidth / bg.width;
      return {
        gap_x_raw: bestX,
        gap_x_display: Math.round(bestX * scale),
        best_score: Math.round(bestScore * 10000) / 10000,
      };
    },
    bgUrl,
    pieceUrl,
    displayWidth,
  )
}

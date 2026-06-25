/// <reference lib="dom" />

/**
 * 反检测注入脚本
 *
 * 在页面加载前注入，隐藏自动化痕迹。
 * 从 examples/bytedance-captcha/src/anti-detection.js 迁移，移除了 WASM Hook 部分。
 * 返回的函数可直接传给 puppeteer 的 page.evaluateOnNewDocument。
 */

/**
 * 返回要在浏览器中执行的反检测注入函数
 * @returns 可直接传给 page.evaluateOnNewDocument 的函数
 */
export function getAntiDetectionScript(): () => void {
  return () => {
    // 1. 隐藏 webdriver 标志
    Object.defineProperty(navigator, 'webdriver', {
      get: () => false,
      configurable: true,
    });

    // 2. 伪造 chrome 对象
    const w = window as any;
    if (!w.chrome) w.chrome = {};
    w.chrome.runtime = {
      OnInstalledReason: { INSTALL: 'install', UPDATE: 'update', CHROME_UPDATE: 'chrome_update', SHARED_MODULE_UPDATE: 'shared_module_update' },
      OnRestartRequiredReason: { APP_UPDATE: 'app_update', OS_UPDATE: 'os_update', PERIODIC: 'periodic' },
      PlatformArch: { ARM: 'arm', ARM64: 'arm64', X86_32: 'x86-32', X86_64: 'x86-64' },
      PlatformNaclArch: { ARM: 'arm', X86_32: 'x86-32', X86_64: 'x86-64', MIPS: 'mips', MIPS64: 'mips64' },
      PlatformOs: { MAC: 'mac', WIN: 'win', ANDROID: 'android', CROS: 'cros', LINUX: 'linux', OPENBSD: 'openbsd' },
      RequestUpdateCheckStatus: { THROTTLED: 'throttled', NO_UPDATE: 'no_update', UPDATE_AVAILABLE: 'update_available' },
      connect: () => {},
      sendMessage: () => {},
      getManifest: () => ({}),
      id: 'undefined',
      getURL: (p: string) => `chrome-extension://undefined/${p}`,
    };
    w.chrome.loadTimes = function () {
      const now = Date.now() / 1000;
      return {
        commitLoadTime: now - Math.random() * 5,
        connectionInfo: 'h2',
        finishDocumentLoadTime: now,
        finishLoadTime: now,
        firstPaintAfterLoadTime: 0,
        firstPaintTime: now - Math.random() * 3,
        navigationType: 'Other',
        npnNegotiatedProtocol: 'h2',
        requestTime: now - Math.random() * 8,
        startLoadTime: now - Math.random() * 8,
        wasAlternateProtocolAvailable: false,
        wasFetchedViaSpdy: true,
        wasNpnNegotiated: true,
      };
    };
    w.chrome.csi = function () {
      return {
        onloadT: Date.now() - Math.random() * 1000,
        pageT: Math.random() * 1000 + 100,
        startE: Date.now() - Math.random() * 2000,
        tran: 15,
      };
    };

    // 3. 伪造 plugins
    Object.defineProperty(navigator, 'plugins', {
      get: () => {
        const plugins = [
          { name: 'Chrome PDF Plugin', filename: 'internal-pdf-viewer', description: 'Portable Document Format' },
          { name: 'Chrome PDF Viewer', filename: 'mhjfbmdgcfjbbpaeojofohoefgiehjai', description: '' },
          { name: 'Native Client', filename: 'internal-nacl-plugin', description: '' },
        ];
        const arr = Object.create(PluginArray.prototype);
        plugins.forEach((p, i) => {
          arr[i] = Object.create(Plugin.prototype, {
            name: { value: p.name },
            filename: { value: p.filename },
            description: { value: p.description },
            length: { value: 0 },
          });
        });
        Object.defineProperty(arr, 'length', { value: plugins.length });
        Object.defineProperty(arr, 'refresh', { value: () => {} });
        return arr;
      },
      configurable: true,
    });

    // 4. languages
    Object.defineProperty(navigator, 'languages', {
      get: () => ['zh-CN', 'zh', 'en-US', 'en'],
      configurable: true,
    });

    // 5. Permissions 伪装
    const navPerms = (navigator as any).permissions;
    const origQuery = navPerms.query;
    navPerms.query = (p: { name: string }) =>
      p.name === 'notifications'
        ? Promise.resolve({ state: 'default', onchange: null })
        : p.name === 'clipboard-read' || p.name === 'clipboard-write'
          ? Promise.resolve({ state: 'granted', onchange: null })
          : origQuery(p);

    // 6. WebGL 伪装
    const glProto1 = WebGLRenderingContext.prototype as any;
    const gp1 = glProto1.getParameter;
    glProto1.getParameter = function (param: number) {
      if (param === 37445) return 'Google Inc. (Intel)';
      if (param === 37446) return 'ANGLE (Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11)';
      return gp1.call(this, param);
    };
    const glProto2 = WebGL2RenderingContext.prototype as any;
    const gp2 = glProto2.getParameter;
    glProto2.getParameter = function (param: number) {
      if (param === 37445) return 'Google Inc. (Intel)';
      if (param === 37446) return 'ANGLE (Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11)';
      return gp2.call(this, param);
    };

    // 7. 硬件信息
    Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 8, configurable: true });
    Object.defineProperty(navigator, 'deviceMemory', { get: () => 8, configurable: true });
    Object.defineProperty(navigator, 'maxTouchPoints', { get: () => 10, configurable: true });

    // 8. 屏幕信息
    Object.defineProperty(screen, 'width', { get: () => 1920, configurable: true });
    Object.defineProperty(screen, 'height', { get: () => 1080, configurable: true });
    Object.defineProperty(screen, 'availWidth', { get: () => 1920, configurable: true });
    Object.defineProperty(screen, 'availHeight', { get: () => 1040, configurable: true });
    Object.defineProperty(screen, 'colorDepth', { get: () => 24, configurable: true });
    Object.defineProperty(screen, 'pixelDepth', { get: () => 24, configurable: true });
  };
}

/**
 * AWS V4 签名工具
 *
 * 用于 ImageX / VOD 上传服务的请求签名。
 * 移植自 examples/jimeng/老方案/jimeng.py 的 create_aws_signature 函数。
 */

import { createHmac, createHash } from 'node:crypto'

/** SHA-256 哈希（hex） */
function sha256Hex(data: string): string {
  return createHash('sha256').update(data, 'utf8').digest('hex')
}

/** HMAC-SHA256（Buffer → Buffer） */
function hmacSha256(key: string | Buffer, data: string): Buffer {
  return createHmac('sha256', key).update(data, 'utf8').digest()
}

/** URL query 解析（保持顺序，支持空值参数） */
function parseQuery(search: string): Array<[string, string]> {
  if (!search) return []
  return search.split('&').map(pair => {
    const idx = pair.indexOf('=')
    if (idx < 0) return [pair, '']
    return [pair.slice(0, idx), pair.slice(idx + 1)]
  })
}

/**
 * 构建 AWS V4 签名 Authorization 头。
 *
 * @param method HTTP 方法（GET / POST）
 * @param url 完整 URL（含 query string）
 * @param headers 请求头（至少含 x-amz-date，POST 时含 x-amz-content-sha256）
 * @param accessKeyId AK
 * @param secretAccessKey SK
 * @param sessionToken ST（可选）
 * @param payload POST body（GET 时为空字符串）
 * @param awsRegion 区域（国内 cn-north-1，海外 ap-southeast-1）
 * @param serviceName 服务名（imagex / vod）
 * @returns Authorization 头值
 */
export function createAwsSignature(
  method: string,
  url: string,
  headers: Record<string, string>,
  accessKeyId: string,
  secretAccessKey: string,
  sessionToken?: string,
  payload?: string,
  awsRegion?: string,
  serviceName?: string,
): string {
  const parsed = new URL(url)
  const pathname = parsed.pathname || '/'
  const search = parsed.search ? parsed.search.slice(1) : ''

  const timestamp = headers['x-amz-date'] || ''
  const date = timestamp.slice(0, 8)
  const region = awsRegion || 'cn-north-1'
  const service = serviceName || 'imagex'

  // 规范化 query string
  const params = parseQuery(search).sort((a, b) => a[0].localeCompare(b[0]))
  const canonicalQueryString = params.map(([k, v]) => `${k}=${v}`).join('&')

  // 规范化 headers
  const signedHeadersMap: Record<string, string> = {
    'x-amz-date': timestamp,
  }
  if (sessionToken) {
    signedHeadersMap['x-amz-security-token'] = sessionToken
  }
  const payloadStr = payload || ''
  const payloadHash = method.toUpperCase() === 'POST' && payloadStr
    ? sha256Hex(payloadStr)
    : sha256Hex('')
  if (method.toUpperCase() === 'POST' && payloadStr) {
    signedHeadersMap['x-amz-content-sha256'] = payloadHash
  }

  const sortedKeys = Object.keys(signedHeadersMap).sort()
  const signedHeaders = sortedKeys.join(';')
  const canonicalHeaders = sortedKeys
    .map(k => `${k}:${signedHeadersMap[k].trim()}\n`)
    .join('')

  // 规范化请求
  const canonicalRequest = `${method.toUpperCase()}\n${pathname}\n${canonicalQueryString}\n${canonicalHeaders}\n${signedHeaders}\n${payloadHash}`

  // 签名
  const credentialScope = `${date}/${region}/${service}/aws4_request`
  const stringToSign = `AWS4-HMAC-SHA256\n${timestamp}\n${credentialScope}\n${sha256Hex(canonicalRequest)}`

  const kDate = hmacSha256(`AWS4${secretAccessKey}`, date)
  const kRegion = hmacSha256(kDate, region)
  const kService = hmacSha256(kRegion, service)
  const kSigning = hmacSha256(kService, 'aws4_request')
  const signature = hmacSha256(kSigning, stringToSign).toString('hex')

  return `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`
}

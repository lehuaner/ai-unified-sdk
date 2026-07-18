/** 并发控制（p-limit 封装） */
export function pLimit(concurrency: number) {
  let activeCount = 0
  const queue: Array<() => void> = []

  function next(): void {
    if (queue.length > 0 && activeCount < concurrency) {
      activeCount++
      const task = queue.shift()
      if (task) task()
    }
  }

  function run<T>(fn: () => Promise<T>): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const execute = async (): Promise<void> => {
        try { resolve(await fn()) }
        catch (error) { reject(error) }
        finally { activeCount--; next() }
      }
      queue.push(execute)
      next()
    })
  }

  return { run }
}

/** 并发映射 */
export async function pMap<T, R>(
  items: T[],
  fn: (item: T, index: number) => Promise<R>,
  concurrency: number = 3,
): Promise<R[]> {
  const limit = pLimit(concurrency)
  return Promise.all(items.map((item, index) => limit.run(() => fn(item, index))))
}

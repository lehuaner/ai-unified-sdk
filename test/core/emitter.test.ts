import { describe, it, expect } from 'vitest'
import { EventEmitter } from '../../src/core/emitter'

describe('EventEmitter', () => {
  it('on/emit 应正确触发事件', () => {
    const emitter = new EventEmitter<{ test: string }>()
    let received = ''
    emitter.on('test', (data) => { received = data })
    emitter.emit('test', 'hello')
    expect(received).toBe('hello')
  })

  it('once 应只触发一次', () => {
    const emitter = new EventEmitter<{ test: number }>()
    let sum = 0
    emitter.once('test', (data) => { sum += data })
    emitter.emit('test', 1)
    emitter.emit('test', 2)
    expect(sum).toBe(1)
  })

  it('off 应移除监听', () => {
    const emitter = new EventEmitter<{ test: number }>()
    let sum = 0
    const handler = (data: number) => { sum += data }
    emitter.on('test', handler)
    emitter.emit('test', 1)
    emitter.off('test', handler)
    emitter.emit('test', 2)
    expect(sum).toBe(1)
  })

  it('removeAllListeners 应清空监听', () => {
    const emitter = new EventEmitter<{ test: number }>()
    let sum = 0
    emitter.on('test', (data) => { sum += data })
    emitter.removeAllListeners('test')
    emitter.emit('test', 1)
    expect(sum).toBe(0)
  })
})

// tests/unit/server/inquiry.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

vi.mock('~/server/utils/db', () => ({ execute: vi.fn() }))
import { execute } from '~/server/utils/db'

beforeEach(() => vi.clearAllMocks())
afterEach(() => vi.unstubAllGlobals())

describe('POST /api/inquiry', () => {
  it('throws 400 when required fields missing', async () => {
    vi.stubGlobal('readBody', vi.fn().mockResolvedValue({ name: '', email: '', message: '' }))
    const { default: handler } = await import('~/server/api/inquiry/index.post')
    await expect(handler({} as any)).rejects.toMatchObject({ statusCode: 400 })
  })

  it('saves inquiry and returns ok', async () => {
    vi.stubGlobal('readBody', vi.fn().mockResolvedValue({ name: '홍길동', email: 'test@test.com', message: '문의합니다' }))
    vi.mocked(execute).mockResolvedValue({ insertId: 1, affectedRows: 1 } as any)
    const { default: handler } = await import('~/server/api/inquiry/index.post')
    const result = await handler({} as any)
    expect(result).toMatchObject({ ok: true })
  })
})

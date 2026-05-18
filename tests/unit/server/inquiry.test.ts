import { describe, it, expect, vi } from 'vitest'

vi.mock('~/server/utils/db', () => ({ execute: vi.fn() }))
import { execute } from '~/server/utils/db'

describe('POST /api/inquiry', () => {
  it('throws 400 when required fields missing', async () => {
    const { default: handler } = await import('~/server/api/inquiry/index.post')
    const event = { readBody: vi.fn().mockResolvedValue({ name: '', email: '', message: '' }) } as any
    await expect(handler(event)).rejects.toMatchObject({ statusCode: 400 })
  })

  it('saves inquiry and returns ok', async () => {
    vi.mocked(execute).mockResolvedValue({ insertId: 1, affectedRows: 1 } as any)
    const { default: handler } = await import('~/server/api/inquiry/index.post')
    const event = {
      readBody: vi.fn().mockResolvedValue({ name: '홍길동', email: 'test@test.com', message: '문의합니다' }),
    } as any
    const result = await handler(event)
    expect(result).toMatchObject({ ok: true })
  })
})

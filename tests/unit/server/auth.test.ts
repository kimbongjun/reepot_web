import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('~/server/utils/db', () => ({
  query: vi.fn(),
}))
vi.mock('bcryptjs', () => ({
  default: { compare: vi.fn() },
}))
vi.mock('~/server/utils/jwt', () => ({
  signToken: vi.fn(() => 'mock-jwt-token'),
}))

import { query } from '~/server/utils/db'
import bcrypt from 'bcryptjs'

describe('POST /api/auth/login', () => {
  beforeEach(() => vi.clearAllMocks())

  it('returns 401 when user not found', async () => {
    vi.mocked(query).mockResolvedValue([])
    const { default: handler } = await import('~/server/api/auth/login.post')
    const event = {
      node: { req: {}, res: {} },
      readBody: vi.fn().mockResolvedValue({ username: 'nobody', password: 'wrong' }),
    } as any
    await expect(handler(event)).rejects.toMatchObject({ statusCode: 401 })
  })

  it('returns 401 for wrong password', async () => {
    vi.mocked(query).mockResolvedValue([{ id: 1, username: 'admin', password: 'hashed' }] as any)
    vi.mocked(bcrypt.compare).mockResolvedValue(false as never)
    const { default: handler } = await import('~/server/api/auth/login.post')
    const event = {
      node: { req: {}, res: {} },
      readBody: vi.fn().mockResolvedValue({ username: 'admin', password: 'wrong' }),
    } as any
    await expect(handler(event)).rejects.toMatchObject({ statusCode: 401 })
  })

  it('returns ok for valid credentials', async () => {
    vi.mocked(query).mockResolvedValue([{ id: 1, username: 'admin', password: 'hashed' }] as any)
    vi.mocked(bcrypt.compare).mockResolvedValue(true as never)
    const mockCookieSetter = vi.fn()
    const { default: handler } = await import('~/server/api/auth/login.post')
    const event = {
      node: { req: {}, res: { setHeader: mockCookieSetter } },
      readBody: vi.fn().mockResolvedValue({ username: 'admin', password: 'correct' }),
    } as any
    // setCookie is a Nitro global; mock it
    vi.stubGlobal('setCookie', vi.fn())
    const result = await handler(event)
    expect(result).toMatchObject({ ok: true })
  })
})

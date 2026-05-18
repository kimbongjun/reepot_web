import { describe, it, expect, beforeAll } from 'vitest'
import { signToken, verifyToken } from '~/server/utils/jwt'

beforeAll(() => {
  process.env.JWT_SECRET = 'test-secret-32-chars-long-enough!'
})

describe('signToken', () => {
  it('returns a string token', () => {
    const token = signToken({ id: 1, username: 'admin' })
    expect(typeof token).toBe('string')
    expect(token.split('.')).toHaveLength(3)
  })
})

describe('verifyToken', () => {
  it('returns payload for valid token', () => {
    const token = signToken({ id: 1, username: 'admin' })
    const payload = verifyToken(token)
    expect(payload).toMatchObject({ id: 1, username: 'admin' })
  })

  it('throws for expired token', async () => {
    const token = signToken({ id: 1, username: 'admin' }, '1ms')
    await new Promise(r => setTimeout(r, 5))
    expect(() => verifyToken(token)).toThrow()
  })

  it('throws for tampered token', () => {
    const token = signToken({ id: 1, username: 'admin' })
    const tampered = token.slice(0, -3) + 'xxx'
    expect(() => verifyToken(tampered)).toThrow()
  })
})

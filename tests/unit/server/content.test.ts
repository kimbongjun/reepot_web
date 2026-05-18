import { describe, it, expect, vi } from 'vitest'

vi.mock('~/server/utils/db', () => ({ query: vi.fn(), execute: vi.fn() }))
import { query, execute } from '~/server/utils/db'

describe('GET /api/content', () => {
  it('returns all content items', async () => {
    vi.mocked(query).mockResolvedValue([
      { id: 1, page_key: 'home.hero.title', value: '리풋', type: 'text' },
    ] as any)
    const { default: handler } = await import('~/server/api/content/index.get')
    const result = await handler({} as any)
    expect(result).toHaveLength(1)
    expect(result[0].page_key).toBe('home.hero.title')
  })
})

describe('PUT /api/content/:id', () => {
  it('updates content value', async () => {
    vi.mocked(execute).mockResolvedValue({ affectedRows: 1 } as any)
    const { default: handler } = await import('~/server/api/content/[id].put')
    const event = {
      context: { params: { id: '1' } },
      readBody: vi.fn().mockResolvedValue({ value: '새 제목', type: 'text' }),
    } as any
    const result = await handler(event)
    expect(result).toMatchObject({ ok: true })
  })

  it('throws 404 when content not found', async () => {
    vi.mocked(execute).mockResolvedValue({ affectedRows: 0 } as any)
    const { default: handler } = await import('~/server/api/content/[id].put')
    const event = {
      context: { params: { id: '999' } },
      readBody: vi.fn().mockResolvedValue({ value: '없음', type: 'text' }),
    } as any
    await expect(handler(event)).rejects.toMatchObject({ statusCode: 404 })
  })
})

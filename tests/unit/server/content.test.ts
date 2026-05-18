// tests/unit/server/content.test.ts
import { describe, it, expect, vi, afterEach } from 'vitest'

vi.mock('~/server/utils/db', () => ({ query: vi.fn(), execute: vi.fn() }))
import { query, execute } from '~/server/utils/db'

afterEach(() => vi.unstubAllGlobals())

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
    vi.stubGlobal('readBody', vi.fn().mockResolvedValue({ value: '새 제목', type: 'text' }))
    vi.stubGlobal('getRouterParam', vi.fn().mockReturnValue('1'))
    vi.mocked(execute).mockResolvedValue({ affectedRows: 1 } as any)
    const { default: handler } = await import('~/server/api/content/[id].put')
    const result = await handler({} as any)
    expect(result).toMatchObject({ ok: true })
  })

  it('throws 404 when content not found', async () => {
    vi.stubGlobal('readBody', vi.fn().mockResolvedValue({ value: '없음', type: 'text' }))
    vi.stubGlobal('getRouterParam', vi.fn().mockReturnValue('999'))
    vi.mocked(execute).mockResolvedValue({ affectedRows: 0 } as any)
    const { default: handler } = await import('~/server/api/content/[id].put')
    await expect(handler({} as any)).rejects.toMatchObject({ statusCode: 404 })
  })
})

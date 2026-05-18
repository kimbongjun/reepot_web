// tests/unit/stores/admin.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAdminStore } from '~/stores/admin'

vi.stubGlobal('$fetch', vi.fn())

beforeEach(() => {
  setActivePinia(createPinia())
  vi.clearAllMocks()
})

describe('useAdminStore', () => {
  it('login() sets isLoggedIn and username on success', async () => {
    vi.mocked($fetch).mockResolvedValue({})
    const store = useAdminStore()
    await store.login('admin', 'Admin2026!')
    expect(store.isLoggedIn).toBe(true)
    expect(store.username).toBe('admin')
  })

  it('login() propagates error and does not set isLoggedIn on failure', async () => {
    vi.mocked($fetch).mockRejectedValue(new Error('401'))
    const store = useAdminStore()
    await expect(store.login('admin', 'wrong')).rejects.toThrow()
    expect(store.isLoggedIn).toBe(false)
  })

  it('logout() resets isLoggedIn and username', () => {
    const store = useAdminStore()
    store.isLoggedIn = true
    store.username = 'admin'
    store.logout()
    expect(store.isLoggedIn).toBe(false)
    expect(store.username).toBe('')
  })
})

// tests/unit/setup.ts — global stubs for Nitro/h3 auto-import globals
import { vi } from 'vitest'

// Nitro handler wrapper — just passes the function through
vi.stubGlobal('defineEventHandler', (fn: Function) => fn)
vi.stubGlobal('defineNitroPlugin', (fn: Function) => fn)

// h3 helpers
vi.stubGlobal('createError', (input: { statusCode?: number; message?: string }) => {
  const err: any = new Error(input.message ?? 'Error')
  err.statusCode = input.statusCode ?? 500
  return err
})
vi.stubGlobal('readBody', vi.fn())
vi.stubGlobal('getRouterParam', vi.fn())
vi.stubGlobal('getCookie', vi.fn())
vi.stubGlobal('setCookie', vi.fn())
vi.stubGlobal('getRequestURL', vi.fn(() => new URL('http://localhost/')))

// Nitro runtime
vi.stubGlobal('useNitroApp', vi.fn(() => ({ db: null })))
vi.stubGlobal('useRuntimeConfig', vi.fn(() => ({
  jwtSecret: 'test-secret-32-chars-long-enough!',
  dbHost: '127.0.0.1',
  dbPort: '3306',
  dbUser: 'test',
  dbPassword: 'test',
  dbName: 'test',
})))

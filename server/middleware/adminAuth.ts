import { verifyToken } from '~/server/utils/jwt'

const PROTECTED_PREFIXES = [
  '/api/content',
  '/api/popup/all',
  '/api/popup',
  '/api/inquiry',
]

const PUBLIC_EXCEPTIONS = [
  { method: 'GET', path: '/api/content' },
  { method: 'GET', path: '/api/popup' },
  { method: 'POST', path: '/api/inquiry' },
]

export default defineEventHandler((event) => {
  const path = getRequestURL(event).pathname
  const method = event.node.req.method ?? 'GET'

  const isPublicException = PUBLIC_EXCEPTIONS.some(
    (e) => e.method === method && path === e.path
  )
  if (isPublicException) return

  const needsAuth = PROTECTED_PREFIXES.some((prefix) => path.startsWith(prefix))
  if (!needsAuth) return

  const token = getCookie(event, 'jwt')
  if (!token) {
    throw createError({ statusCode: 401, message: '인증이 필요합니다.' })
  }

  try {
    verifyToken(token)
  } catch {
    throw createError({ statusCode: 401, message: '유효하지 않은 토큰입니다.' })
  }
})

import bcrypt from 'bcryptjs'
import { query } from '~/server/utils/db'
import { signToken } from '~/server/utils/jwt'

export default defineEventHandler(async (event) => {
  const { username, password } = await readBody(event)

  if (!username || !password) {
    throw createError({ statusCode: 400, message: '아이디와 비밀번호를 입력하세요.' })
  }

  const rows = await query<any>(
    'SELECT id, username, password FROM admins WHERE username = ?',
    [username]
  )

  if (rows.length === 0) {
    throw createError({ statusCode: 401, message: '아이디 또는 비밀번호가 올바르지 않습니다.' })
  }

  const admin = rows[0]
  const valid = await bcrypt.compare(password, admin.password)

  if (!valid) {
    throw createError({ statusCode: 401, message: '아이디 또는 비밀번호가 올바르지 않습니다.' })
  }

  const token = signToken({ id: admin.id, username: admin.username })

  setCookie(event, 'jwt', token, {
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 60 * 60 * 8,
    path: '/',
    secure: process.env.NODE_ENV === 'production',
  })

  return { ok: true }
})

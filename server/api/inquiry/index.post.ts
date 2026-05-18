import { execute } from '~/server/utils/db'

export default defineEventHandler(async (event) => {
  const { name, email, message } = await readBody(event)

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    throw createError({ statusCode: 400, message: '모든 필드를 입력하세요.' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    throw createError({ statusCode: 400, message: '올바른 이메일 형식이 아닙니다.' })
  }

  await execute(
    'INSERT INTO inquiries (name, email, message) VALUES (?, ?, ?)',
    [name.trim(), email.trim(), message.trim()]
  )

  return { ok: true }
})

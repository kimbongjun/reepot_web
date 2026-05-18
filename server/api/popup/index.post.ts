// server/api/popup/index.post.ts
import { execute } from '~/server/utils/db'

export default defineEventHandler(async (event) => {
  const { title, body, image_url, is_active, start_at, end_at } = await readBody(event)

  if (!title?.trim() || !body?.trim()) {
    throw createError({ statusCode: 400, message: '제목과 내용을 입력하세요.' })
  }

  const result = await execute(
    'INSERT INTO popups (title, body, image_url, is_active, start_at, end_at) VALUES (?, ?, ?, ?, ?, ?)',
    [title.trim(), body.trim(), image_url ?? null, is_active ?? 0, start_at ?? null, end_at ?? null]
  )
  return { ok: true, id: result.insertId }
})

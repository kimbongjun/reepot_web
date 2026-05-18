import { execute } from '~/server/utils/db'

export default defineEventHandler(async (event) => {
  const { title, body, image_url, is_active, start_at, end_at } = await readBody(event)
  const result = await execute(
    'INSERT INTO popups (title, body, image_url, is_active, start_at, end_at) VALUES (?, ?, ?, ?, ?, ?)',
    [title, body, image_url ?? null, is_active ?? 0, start_at ?? null, end_at ?? null]
  )
  return { ok: true, id: result.insertId }
})

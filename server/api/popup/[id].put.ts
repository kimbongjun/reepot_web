// server/api/popup/[id].put.ts
import { execute } from '~/server/utils/db'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const { title, body, image_url, is_active, start_at, end_at } = await readBody(event)

  if (!title?.trim() || !body?.trim()) {
    throw createError({ statusCode: 400, message: '제목과 내용을 입력하세요.' })
  }

  const result = await execute(
    'UPDATE popups SET title=?, body=?, image_url=?, is_active=?, start_at=?, end_at=? WHERE id=?',
    [title.trim(), body.trim(), image_url ?? null, is_active ?? 0, start_at ?? null, end_at ?? null, id]
  )
  if (result.affectedRows === 0) throw createError({ statusCode: 404, message: '팝업을 찾을 수 없습니다.' })
  return { ok: true }
})

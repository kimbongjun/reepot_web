import { execute } from '~/server/utils/db'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const { title, body, image_url, is_active, start_at, end_at } = await readBody(event)
  const result = await execute(
    'UPDATE popups SET title=?, body=?, image_url=?, is_active=?, start_at=?, end_at=? WHERE id=?',
    [title, body, image_url ?? null, is_active ?? 0, start_at ?? null, end_at ?? null, id]
  )
  if (result.affectedRows === 0) throw createError({ statusCode: 404, message: '팝업 없음' })
  return { ok: true }
})

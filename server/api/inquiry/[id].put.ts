import { execute } from '~/server/utils/db'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const result = await execute('UPDATE inquiries SET is_read = 1 WHERE id = ?', [id])
  if (result.affectedRows === 0) throw createError({ statusCode: 404, message: '문의 없음' })
  return { ok: true }
})

import { execute } from '~/server/utils/db'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const result = await execute('DELETE FROM popups WHERE id = ?', [id])
  if (result.affectedRows === 0) throw createError({ statusCode: 404, message: '팝업 없음' })
  return { ok: true }
})

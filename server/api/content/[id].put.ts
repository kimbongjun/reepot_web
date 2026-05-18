import { execute } from '~/server/utils/db'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const { value, type } = await readBody(event)

  const result = await execute(
    'UPDATE contents SET value = ?, type = ? WHERE id = ?',
    [value, type ?? 'text', id]
  )

  if (result.affectedRows === 0) {
    throw createError({ statusCode: 404, message: '콘텐츠를 찾을 수 없습니다.' })
  }

  return { ok: true }
})

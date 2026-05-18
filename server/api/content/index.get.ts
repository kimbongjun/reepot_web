import { query } from '~/server/utils/db'

export default defineEventHandler(async () => {
  return query('SELECT id, page_key, value, type FROM contents ORDER BY id')
})

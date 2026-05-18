import { query } from '~/server/utils/db'

export default defineEventHandler(async () => {
  return query('SELECT * FROM popups ORDER BY id DESC')
})

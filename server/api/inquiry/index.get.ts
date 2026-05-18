import { query } from '~/server/utils/db'

export default defineEventHandler(async () => {
  return query(
    'SELECT id, name, email, message, is_read, created_at FROM inquiries ORDER BY created_at DESC'
  )
})

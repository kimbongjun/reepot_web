// server/api/popup/all.get.ts
import { query } from '~/server/utils/db'

export default defineEventHandler(async () => {
  return query(
    'SELECT id, title, body, image_url, is_active, start_at, end_at FROM popups ORDER BY id DESC'
  )
})

// server/api/popup/index.get.ts
import { query } from '~/server/utils/db'

export default defineEventHandler(async () => {
  return query(
    `SELECT id, title, body, image_url FROM popups
     WHERE is_active = 1
       AND (start_at IS NULL OR start_at <= NOW())
       AND (end_at   IS NULL OR end_at   >= NOW())
     LIMIT 1`
  )
})

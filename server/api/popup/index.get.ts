import { query } from '~/server/utils/db'

export default defineEventHandler(async () => {
  const now = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return query(
    `SELECT id, title, body, image_url FROM popups
     WHERE is_active = 1
       AND (start_at IS NULL OR start_at <= ?)
       AND (end_at IS NULL OR end_at >= ?)
     LIMIT 1`,
    [now, now]
  )
})

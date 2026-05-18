import bcrypt from 'bcryptjs'
import mysql from 'mysql2/promise'
import * as dotenv from 'dotenv'
dotenv.config()

async function seed() {
  const db = await mysql.createConnection({
    host: process.env.DATABASE_HOST,
    port: Number(process.env.DATABASE_PORT),
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
  })
  const hash = await bcrypt.hash('Admin2026!', 12)
  await db.execute(
    'INSERT INTO admins (username, password) VALUES (?, ?) ON DUPLICATE KEY UPDATE password = ?',
    ['admin', hash, hash]
  )
  console.log('Admin seeded: admin / Admin2026!')
  await db.end()
}
seed()

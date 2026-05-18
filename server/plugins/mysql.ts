import mysql from 'mysql2/promise'

declare module 'nitropack' {
  interface NitroApp {
    db: mysql.Pool
  }
}

export default defineNitroPlugin((nitroApp) => {
  const config = useRuntimeConfig()
  nitroApp.db = mysql.createPool({
    host: config.dbHost,
    port: Number(config.dbPort),
    user: config.dbUser,
    password: config.dbPassword,
    database: config.dbName,
    waitForConnections: true,
    connectionLimit: 10,
  })
})

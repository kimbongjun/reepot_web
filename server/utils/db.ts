import type { ResultSetHeader, RowDataPacket } from 'mysql2'

export function useDb() {
  const nitroApp = useNitroApp()
  return nitroApp.db
}

export async function query<T extends RowDataPacket>(
  sql: string,
  params: unknown[] = []
): Promise<T[]> {
  const db = useDb()
  const [rows] = await db.execute<T[]>(sql, params)
  return rows
}

export async function execute(
  sql: string,
  params: unknown[] = []
): Promise<ResultSetHeader> {
  const db = useDb()
  const [result] = await db.execute<ResultSetHeader>(sql, params)
  return result
}

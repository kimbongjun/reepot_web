import jwt from 'jsonwebtoken'

interface AdminPayload {
  id: number
  username: string
}

export function signToken(payload: AdminPayload, expiresIn = '8h'): string {
  const secret = process.env.JWT_SECRET ?? useRuntimeConfig().jwtSecret
  return jwt.sign(payload, secret, { expiresIn } as jwt.SignOptions)
}

export function verifyToken(token: string): AdminPayload {
  const secret = process.env.JWT_SECRET ?? useRuntimeConfig().jwtSecret
  return jwt.verify(token, secret) as AdminPayload
}

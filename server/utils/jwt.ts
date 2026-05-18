import jwt from 'jsonwebtoken'

interface AdminPayload {
  id: number
  username: string
}

function getSecret(): string {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error('JWT_SECRET environment variable is not set')
  return secret
}

export function signToken(payload: AdminPayload, expiresIn = '8h'): string {
  return jwt.sign(payload, getSecret(), { expiresIn } as jwt.SignOptions)
}

export function verifyToken(token: string): AdminPayload {
  return jwt.verify(token, getSecret()) as AdminPayload
}

import jwt from 'jsonwebtoken';
import { JwtPayload } from '../types';

const JWT_SECRET: string = process.env.JWT_SECRET || 'fallback-secret-change-in-production';
const JWT_EXPIRES_IN: number = parseInt(process.env.JWT_EXPIRES_IN || '15m') || 900; // 15 minutes in seconds

export function signAccessToken(payload: JwtPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyAccessToken(token: string): JwtPayload {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch (error) {
    throw new Error('Invalid or expired access token');
  }
}

export function getAccessTokenExpiry(): number {
  return JWT_EXPIRES_IN;
}

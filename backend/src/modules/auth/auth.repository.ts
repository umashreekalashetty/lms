import { pool } from '../../config/database';
import { User, RefreshToken } from '../../types';

export class AuthRepository {
  async createUser(email: string, passwordHash: string, name: string): Promise<User> {
    const query = `
      INSERT INTO users (email, password_hash, name)
      VALUES (?, ?, ?)
    `;
    
    const [result] = await pool.query(query, [email, passwordHash, name]);
    const userId = (result as any).insertId;
    
    return this.getUserById(userId);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const query = `SELECT * FROM users WHERE email = ?`;
    const [rows] = await pool.query(query, [email]);
    const users = rows as any[];
    
    if (users.length === 0) return null;
    return users[0] as User;
  }

  async getUserById(id: number): Promise<User> {
    const query = `SELECT * FROM users WHERE id = ?`;
    const [rows] = await pool.query(query, [id]);
    const users = rows as any[];
    
    if (users.length === 0) {
      throw new Error('User not found');
    }
    
    return users[0] as User;
  }

  async createRefreshToken(
    userId: number,
    tokenHash: string,
    expiresAt: Date
  ): Promise<void> {
    const query = `
      INSERT INTO refresh_tokens (user_id, token_hash, expires_at)
      VALUES (?, ?, ?)
    `;
    
    await pool.query(query, [userId, tokenHash, expiresAt]);
  }

  async getRefreshToken(userId: number, tokenHash: string): Promise<RefreshToken | null> {
    const query = `
      SELECT * FROM refresh_tokens
      WHERE user_id = ? AND token_hash = ? AND revoked_at IS NULL
    `;
    
    const [rows] = await pool.query(query, [userId, tokenHash]);
    const tokens = rows as any[];
    
    if (tokens.length === 0) return null;
    return tokens[0] as RefreshToken;
  }

  async revokeRefreshToken(userId: number, tokenHash: string): Promise<void> {
    const query = `
      UPDATE refresh_tokens
      SET revoked_at = CURRENT_TIMESTAMP
      WHERE user_id = ? AND token_hash = ?
    `;
    
    await pool.query(query, [userId, tokenHash]);
  }

  async revokeAllRefreshTokens(userId: number): Promise<void> {
    const query = `
      UPDATE refresh_tokens
      SET revoked_at = CURRENT_TIMESTAMP
      WHERE user_id = ? AND revoked_at IS NULL
    `;
    
    await pool.query(query, [userId]);
  }

  async deleteExpiredTokens(): Promise<void> {
    const query = `
      DELETE FROM refresh_tokens
      WHERE expires_at < CURRENT_TIMESTAMP
    `;
    
    await pool.query(query);
  }
}

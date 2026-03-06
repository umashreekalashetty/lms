import { AuthRepository } from './auth.repository';
import { hashPassword, comparePassword } from '../../utils/password.utils';
import { signAccessToken } from '../../utils/jwt.utils';
import { hashRefreshToken, generateSecureToken } from '../../utils/token.utils';
import { BadRequestError, UnauthorizedError } from '../../middleware/error.middleware';

const REFRESH_TOKEN_EXPIRY_DAYS = 30;

export class AuthService {
  private authRepository: AuthRepository;

  constructor() {
    this.authRepository = new AuthRepository();
  }

  async register(email: string, password: string, name: string) {
    // Check if user already exists
    const existingUser = await this.authRepository.getUserByEmail(email);
    if (existingUser) {
      throw new BadRequestError('Email already registered');
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Create user
    const user = await this.authRepository.createUser(email, passwordHash, name);

    // Generate tokens
    const accessToken = signAccessToken({ userId: user.id, email: user.email });
    const refreshToken = generateSecureToken();
    const refreshTokenHash = hashRefreshToken(refreshToken);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_EXPIRY_DAYS);

    // Store refresh token
    await this.authRepository.createRefreshToken(user.id, refreshTokenHash, expiresAt);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      accessToken,
      refreshToken,
    };
  }

  async login(email: string, password: string) {
    // Find user
    const user = await this.authRepository.getUserByEmail(email);
    if (!user) {
      throw new UnauthorizedError('Invalid credentials');
    }

    // Verify password
    const isValid = await comparePassword(password, user.password_hash);
    if (!isValid) {
      throw new UnauthorizedError('Invalid credentials');
    }

    // Generate tokens
    const accessToken = signAccessToken({ userId: user.id, email: user.email });
    const refreshToken = generateSecureToken();
    const refreshTokenHash = hashRefreshToken(refreshToken);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_EXPIRY_DAYS);

    // Store refresh token
    await this.authRepository.createRefreshToken(user.id, refreshTokenHash, expiresAt);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      accessToken,
      refreshToken,
    };
  }

  async refreshAccessToken(userId: number, refreshToken: string) {
    const refreshTokenHash = hashRefreshToken(refreshToken);
    
    // Get refresh token from database
    const tokenRecord = await this.authRepository.getRefreshToken(userId, refreshTokenHash);
    
    if (!tokenRecord) {
      throw new UnauthorizedError('Invalid refresh token');
    }

    // Check if expired
    if (new Date(tokenRecord.expires_at) < new Date()) {
      throw new UnauthorizedError('Refresh token expired');
    }

    // Check if revoked
    if (tokenRecord.revoked_at) {
      throw new UnauthorizedError('Refresh token has been revoked');
    }

    // Get user
    const user = await this.authRepository.getUserById(userId);

    // Generate new access token
    const newAccessToken = signAccessToken({ userId: user.id, email: user.email });

    return {
      accessToken: newAccessToken,
    };
  }

  async logout(userId: number, refreshToken?: string) {
    if (refreshToken) {
      const refreshTokenHash = hashRefreshToken(refreshToken);
      await this.authRepository.revokeRefreshToken(userId, refreshTokenHash);
    } else {
      // Revoke all refresh tokens for the user
      await this.authRepository.revokeAllRefreshTokens(userId);
    }
  }
}

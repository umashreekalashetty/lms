import { Response } from 'express';
import { testConnection } from '../../config/database';

export async function healthCheck(_req: Request, res: Response): Promise<void> {
  try {
    const dbConnected = await testConnection();
    
    if (dbConnected) {
      res.status(200).json({
        success: true,
        data: {
          status: 'healthy',
          database: 'connected',
          timestamp: new Date().toISOString(),
        },
      });
    } else {
      res.status(503).json({
        success: false,
        error: 'Database connection failed',
      });
    }
  } catch (error: any) {
    res.status(503).json({
      success: false,
      error: error.message || 'Service unavailable',
    });
  }
}

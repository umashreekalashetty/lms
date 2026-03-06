import { Router, Request as ExpressRequest, Response } from 'express';
import { healthCheck } from './health.controller';

const router = Router();

router.get('/', (req: ExpressRequest, res: Response) => healthCheck(req as any, res));

export default router;

import type { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger.js';

export const metricsMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    const start = Date.now();

    res.on('finish', () => {
        const durationMs = Date.now() - start;
        const userId = req.user?.id ?? 'anonymous';

        logger.info('HTTP Request', {
            method: req.method,
            path: req.originalUrl,
            status: res.statusCode,
            durationMs,
            userId,
        });
    });

    next();
};
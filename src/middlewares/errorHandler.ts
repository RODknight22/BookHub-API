import type { Request, Response, NextFunction } from 'express';

export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    _next: NextFunction
) => {
    console.error('Error capturado:', err);

    if (err.name === 'CastError') {
        return res.status(400).json({
            error: 'El formato del ID proporcionado es invalido'
        });
    }

    if (err instanceof SyntaxError && 'body' in err) {
        return res.status(400).json({
            error: 'El JSON enviado en la peticion tiene un formato invalido.'
        });
    }

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Error interno del servidor.';

    return res.status(statusCode).json({
        error: message
    });
};
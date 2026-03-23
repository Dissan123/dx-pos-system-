import { Request, Response, NextFunction } from 'express';

// Centralized error handling middleware
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    // Log error (you can customize this to log to a file or external service)
    console.error(err);

    // Standardized response format
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || 'Internal Server Error',
        ...(process.env.NODE_ENV === 'development' && { error: err })
    });
};

export default errorHandler;
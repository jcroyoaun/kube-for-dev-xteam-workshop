import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types';

// Error handling middleware
export const errorHandler = (err: Error, req: Request, res: Response<ApiResponse<never>>, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!'
    });
};

// 404 handler
export const notFoundHandler = (req: Request, res: Response<ApiResponse<never>>) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
};
import { Request, Response } from 'express';
import { config } from '../config/app.config';
import { ApiResponse } from '../types';

interface InfoResponse {
    version: string;
    environment: string;
    timestamp: string;
}

interface HealthResponse {
    status: string;
    uptime: number;
    timestamp: string;
}

export class SystemController {
    // GET /v1/info - Get application info
    getInfo = (req: Request, res: Response<ApiResponse<InfoResponse>>) => {
        res.json({
            success: true,
            data: {
                version: config.version,
                environment: config.nodeEnv,
                timestamp: new Date().toISOString()
            }
        });
    };

    // GET /v1/healthcheck - Health check endpoint
    getHealthCheck = (req: Request, res: Response<ApiResponse<HealthResponse>>) => {
        res.json({
            success: true,
            data: {
                status: 'healthy',
                uptime: process.uptime(),
                timestamp: new Date().toISOString()
            }
        });
    };

    // GET /v1/crash - Trigger an unhandled exception (FOR DIDACTIC PURPOSES ONLY!)
    triggerCrash = (req: Request, res: Response) => {
        console.log('🚨 CRASH ENDPOINT CALLED - This will throw an unhandled exception!');
        
        // Simulate different types of crashes based on query parameter
        const crashType = req.query.type as string || 'generic';
        
        // Send response immediately before crashing
        res.json({ 
            success: false, 
            message: `💥 Crash type "${crashType}" initiated! Server will crash in 100ms...`,
            timestamp: new Date().toISOString()
        });
        
        // Use setImmediate to throw exception outside of Express error handling
        setImmediate(() => {
            switch (crashType) {
                case 'null':
                    // Null pointer exception
                    console.log('💥 Triggering null pointer exception...');
                    const nullObj: any = null;
                    console.log(nullObj.someProperty.thatDoesNotExist);
                    break;
                    
                case 'async':
                    // Unhandled promise rejection
                    console.log('💥 Triggering unhandled promise rejection...');
                    Promise.reject(new Error('💥 Unhandled promise rejection - This will crash the process!'));
                    break;
                    
                case 'memory':
                    // Memory exhaustion (be careful with this one!)
                    console.log('💥 Triggering memory exhaustion... (This might take a while)');
                    const bigArray: any[] = [];
                    while (true) {
                        bigArray.push(new Array(1000000).fill('💀'));
                    }
                    break;
                    
                case 'stack':
                    // Stack overflow
                    console.log('💥 Triggering stack overflow...');
                    const recursiveFunction = (): any => recursiveFunction();
                    recursiveFunction();
                    break;
                    
                case 'exit':
                    // Force process exit
                    console.log('💥 Triggering process.exit(1)...');
                    process.exit(1);
                    break;
                    
                default:
                    // Generic unhandled exception
                    console.log('💥 Triggering generic unhandled exception...');
                    throw new Error('💥 BOOM! This is an intentional unhandled exception for didactic purposes!');
            }
        });
    };
}

export const systemController = new SystemController();
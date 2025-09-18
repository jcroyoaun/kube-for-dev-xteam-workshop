import { Request, Response, NextFunction } from 'express';

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
    // Skip logging for healthcheck endpoint
    if (req.path === '/v1/healthcheck') {
        return next();
    }

    const startTime = Date.now();
    const timestamp = new Date().toISOString();
    
    // Log the incoming request
    console.log(`[${timestamp}] 🔥 ${req.method} ${req.path} - Request received`);
    
    // Log request body for POST/PUT requests (but sanitize sensitive data)
    if ((req.method === 'POST' || req.method === 'PUT') && req.body) {
        const sanitizedBody = { ...req.body };
        // Remove sensitive fields if they exist
        if (sanitizedBody.password) sanitizedBody.password = '[REDACTED]';
        if (sanitizedBody.token) sanitizedBody.token = '[REDACTED]';
        
        console.log(`[${timestamp}] 📝 Request body:`, JSON.stringify(sanitizedBody, null, 2));
    }
    
    // Log query parameters if they exist
    if (Object.keys(req.query).length > 0) {
        console.log(`[${timestamp}] 🔍 Query params:`, req.query);
    }

    // Override res.json to log the response
    const originalJson = res.json;
    res.json = function(body: any) {
        const endTime = Date.now();
        const duration = endTime - startTime;
        const responseTimestamp = new Date().toISOString();
        
        console.log(`[${responseTimestamp}] ✅ ${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
        
        // Log response body for errors or successful operations (but limit size)
        if (res.statusCode >= 400 || (res.statusCode >= 200 && res.statusCode < 300)) {
            const responseStr = JSON.stringify(body);
            const truncatedResponse = responseStr.length > 500 
                ? responseStr.substring(0, 500) + '...[truncated]'
                : responseStr;
            console.log(`[${responseTimestamp}] 📤 Response:`, truncatedResponse);
        }
        
        return originalJson.call(this, body);
    };

    next();
};
import express from 'express';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';
import { requestLogger } from './middleware/logging.middleware';

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Request logging middleware (before routes)
app.use(requestLogger);

// Mount API routes
app.use('/v1', routes);

// Error handling middleware
app.use(errorHandler);

// 404 handler (must be last)
app.use(notFoundHandler);

export default app;
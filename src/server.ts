import app from './app';
import { config } from './config/app.config';

// Start the server
app.listen(config.port, () => {
    console.log(`🚀 Server is running on port ${config.port}`);
    console.log(`📋 API endpoints:`);
    console.log(`GET    /v1/info        - Get app info`);
    console.log(`GET    /v1/healthcheck - Health check`);
    console.log(`GET    /v1/crash       - 💥 Trigger crash (DIDACTIC ONLY!)`);
    console.log(`GET    /v1/users       - Get all users`);
    console.log(`GET    /v1/users/:id   - Get user by ID`);
    console.log(`POST   /v1/users       - Create new user`);
    console.log(`PUT    /v1/users/:id   - Update user`);
    console.log(`DELETE /v1/users/:id   - Delete user`);
});

export default app;
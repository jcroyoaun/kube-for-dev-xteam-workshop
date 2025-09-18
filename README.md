# Demo Backend App - User Management API

Just an in-memory CRUD REST API using an Express server

## Workshop Documentation

📚 **[X-Team Kubernetes 101 Workshop](x-team-kubernetes-101-workshop.pdf)** - Slides used on Workshop "From Linux Process IDs to Containerized Cloud Orchestration" 


## Project Structure

```
src/
├── app.ts              # Express app configuration
├── server.ts           # Server entry point
├── config/             # Configuration files
│   └── app.config.ts
├── controllers/        # Route handlers
│   └── user.controller.ts
├── middleware/         # Express middleware
│   └── error.middleware.ts
├── models/             # Data models and business logic
│   └── user.model.ts
├── routes/             # Route definitions
│   ├── index.ts
│   └── user.routes.ts
├── types/              # TypeScript type definitions
│   ├── index.ts
│   ├── api.types.ts
│   └── user.types.ts
└── utils/              # Utility functions
    └── validation.ts
```

## API Endpoints

All endpoints are prefixed with `/v1`:

### System Endpoints
- `GET /v1/info` - Get application info (version, environment)
- `GET /v1/healthcheck` - Health check endpoint
- `GET /v1/crash` - 💥 Trigger unhandled exception (DIDACTIC PURPOSES ONLY!)

### User Management
- `GET /v1/users` - Get all users
- `GET /v1/users/:id` - Get user by ID
- `POST /v1/users` - Create new user
- `PUT /v1/users/:id` - Update user
- `DELETE /v1/users/:id` - Delete user

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run clean` - Clean build directory
- `npm run build:clean` - Clean and build

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (default: development)
- `APP_VERSION` - Application version (default: 1.0.0)

## Development

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. The API will be available at `http://localhost:3000`

Example with custom version:
```bash
APP_VERSION=2.1.0 npm run dev
```

## API Usage Examples

### System Endpoints

**Get application info:**
```bash
curl http://localhost:3000/v1/info
```

**Health check:**
```bash
curl http://localhost:3000/v1/healthcheck
```

**Trigger crash (DIDACTIC PURPOSES ONLY!):**
```bash
# Generic unhandled exception
curl "http://localhost:3000/v1/crash"
```

### User Management Examples

**Get all users:**
```bash
curl http://localhost:3000/v1/users
```

**Create a new user:**
```bash
curl -X POST http://localhost:3000/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "age": 30
  }'
```

**Get a specific user by ID:**
```bash
curl http://localhost:3000/v1/users/1
```

**Update a user:**
```bash
curl -X PUT http://localhost:3000/v1/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "john.smith@example.com",
    "age": 31
  }'
```

**Delete a user:**
```bash
curl -X DELETE http://localhost:3000/v1/users/1
```

### Example Responses

**Successful user creation:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "age": 30,
    "createdAt": "2025-09-17T00:59:23.346Z",
    "updatedAt": "2025-09-17T00:59:23.346Z"
  }
}
```

**Error response (validation failed):**
```json
{
  "success": false,
  "message": "Name and email are required"
}
```


### Docker Commands

```bash
# Build only the app
docker build -t backend .

# Run standalone container
docker run -p 3000:3000 -e APP_VERSION=2.0.0 backend
```

### Environment Variables

- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 3000)
- `APP_VERSION` - Application version for `/v1/info` endpoint

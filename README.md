# Test Full Stack Application

This is a test application for multi-cloud deployment testing. It includes a React frontend and Node.js backend.

## Structure
- `frontend/`: React application
- `backend/`: Node.js Express server
- Docker configuration for both services

## Quick Start

### Development
1. Backend:
```bash
cd backend
npm install
npm run dev
```

2. Frontend:
```bash
cd frontend
npm install
npm start
```

### Using Docker
```bash
docker-compose up --build
```

## Features
- Health check endpoints
- Basic CRUD operations
- Docker containerization
- Environment variable configuration

## Testing Deployment
The application is designed to test:
- Multi-container deployments
- Frontend-backend communication
- Health monitoring
- Environment configuration
- Container orchestration
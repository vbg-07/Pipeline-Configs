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

# ========== DEPLOY ==========
kubectl apply -f k8s/                    # Deploy all files in folder
kubectl apply -f deployment.yml          # Deploy single file

# ========== VIEW ==========
kubectl get pods -n test-fe-be-app       # List pods
kubectl get deployments -n test-fe-be-app # List deployments  
kubectl get services -n test-fe-be-app   # List services
kubectl get all -n test-fe-be-app        # List everything

# ========== LOGS ==========
kubectl logs <pod-name> -n test-fe-be-app           # View logs
kubectl logs -f <pod-name> -n test-fe-be-app        # Follow logs (live)
kubectl logs deployment/frontend -n test-fe-be-app  # Logs by deployment

# ========== DEBUG ==========
kubectl describe pod <pod-name> -n test-fe-be-app   # Detailed pod info
kubectl exec -it <pod-name> -n test-fe-be-app -- sh # Shell into pod

# ========== UPDATE ==========
kubectl rollout restart deployment/frontend -n test-fe-be-app  # Restart
kubectl scale deployment/frontend --replicas=4 -n test-fe-be-app # Scale up

# ========== DELETE ==========
kubectl delete -f k8s/                   # Delete all resources
kubectl delete pod <pod-name> -n test-fe-be-app  # Delete single pod (auto-recreates!)
kubectl delete namespace test-fe-be-app  # Delete everything in namespace
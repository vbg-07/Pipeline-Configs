# Test Full Stack Application

A full-stack web application for learning Docker, GitHub Actions CI/CD pipelines, and Kubernetes deployments. It includes a React frontend and Node.js backend.

## Project Structure

```
test-FE-BE-repo/
├── frontend/           # React application
├── backend/            # Node.js Express server
├── k8s/                # Kubernetes manifests
├── .github/workflows/  # GitHub Actions CI/CD pipeline
└── docker-compose.yml  # Docker Compose configuration
```

## Prerequisites

- Node.js 18+
- Docker Desktop
- kubectl (for Kubernetes deployment)

## Quick Start

### Local Development

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

### Using Docker Compose

```bash
# Build and start all services
docker compose up --build

# Run in detached mode
docker compose up -d

# Stop all services
docker compose down
```

**Access the application:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5001

## Kubernetes Deployment

### Deploy to Kubernetes

```bash
# Create namespace and deploy all resources
kubectl apply -f k8s/namespace.yml
kubectl apply -f k8s/backend-deployment.yml -n test-fe-be-app
kubectl apply -f k8s/frontend-deployment.yml -n test-fe-be-app

# Port forward backend (required for local K8s)
kubectl port-forward service/backend-service 5001:5001 -n test-fe-be-app
```

### View Resources

```bash
# List pods
kubectl get pods -n test-fe-be-app

# List deployments
kubectl get deployments -n test-fe-be-app

# List services
kubectl get services -n test-fe-be-app

# List all resources
kubectl get all -n test-fe-be-app
```

### Logs and Debugging

```bash
# View pod logs
kubectl logs <pod-name> -n test-fe-be-app

# Follow logs in real-time
kubectl logs -f <pod-name> -n test-fe-be-app

# View logs by deployment
kubectl logs deployment/frontend -n test-fe-be-app

# Get detailed pod information
kubectl describe pod <pod-name> -n test-fe-be-app

# Shell into a pod
kubectl exec -it <pod-name> -n test-fe-be-app -- sh
```

### Update and Scale

```bash
# Restart a deployment
kubectl rollout restart deployment/frontend -n test-fe-be-app

# Scale deployment
kubectl scale deployment/frontend --replicas=4 -n test-fe-be-app
```

### Cleanup

```bash
# Delete all resources in namespace
kubectl delete -f k8s/

# Delete entire namespace
kubectl delete namespace test-fe-be-app
```

## CI/CD Pipeline

The GitHub Actions workflow automatically runs on push to `main` branch:

1. **Backend Job**: Installs dependencies, builds Docker image
2. **Frontend Job**: Installs dependencies, builds Docker image
3. **Integration Test**: Runs both services with Docker Compose and tests health endpoint

View pipeline status in the **Actions** tab of the GitHub repository.

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/api/items` | GET | Get all items |
| `/api/items` | POST | Create new item |
| `/api/items/:id` | DELETE | Delete an item |

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Backend server port | 5001 |
| `REACT_APP_API_URL` | Backend API URL | http://localhost:5001 |

## License

MIT
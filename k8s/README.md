# Kubernetes Deployment Guide

This directory contains Kubernetes manifests for the demo-app in two versions:

## Directory Structure

```
k8s/
├── v1/
│   └── deployment.yaml     # Basic deployment only
└── v2/
    ├── configmap.yaml      # Configuration management
    ├── deployment.yaml     # Deployment using ConfigMap
    └── service.yaml        # ClusterIP + NodePort services
```

## Prerequisites

- Docker image built: `docker build -t demo-app:latest .`
- Kubernetes cluster running (minikube, kind, or any K8s cluster)
- kubectl configured

## Deployment Commands

### V1 - Basic Deployment

```bash
# Deploy v1 (deployment only)
kubectl apply -f k8s/v1/

# Check deployment status
kubectl get deployments
kubectl get pods -l app=demo-app

# ⚠️ REQUIRED: Port forward to access the app (v1 has NO service)
kubectl port-forward deployment/demo-app 3000:3000

# Test the app (only works with port-forward active)
curl http://localhost:3000/v1/info
curl http://localhost:3000/v1/healthcheck
```

### V2 - Full Production Setup

```bash
# Deploy v2 (configmap + deployment + services)
kubectl apply -f k8s/v2/

# Check all resources
kubectl get configmap demo-app-config
kubectl get deployments
kubectl get services
kubectl get pods -l app=demo-app

# Option 1: Port forward using the service
kubectl port-forward service/demo-app-service 3000:80

# Option 2: Access via NodePort (NO port-forward needed!)
kubectl get svc demo-app-nodeport

# NodePort curl samples (localhost:30000):
curl http://localhost:30000/v1/info
curl http://localhost:30000/v1/healthcheck
curl http://localhost:30000/v1/users

# Create user via NodePort
curl -X POST http://localhost:30000/v1/users \
  -H "Content-Type: application/json" \
  -d '{"name":"NodePort User","email":"nodeport@example.com","age":25}'

# Crash via NodePort (for demo)
curl "http://localhost:30000/v1/crash?type=null"
```

## Port Forwarding Options

### Option 1: Direct Pod Port Forward
```bash
# Get pod name
kubectl get pods -l app=demo-app

# Port forward to specific pod
kubectl port-forward pod/<pod-name> 3000:3000
```

### Option 2: Deployment Port Forward
```bash
# Port forward to deployment (automatically selects a pod)
kubectl port-forward deployment/demo-app 3000:3000
```

### Option 3: Service Port Forward
```bash
# Port forward through service (v2 only)
kubectl port-forward service/demo-app-service 3000:80
```

### Option 4: NodePort Access (v2 only)
```bash
# Get NodePort details
kubectl get svc demo-app-nodeport

# If using minikube
minikube service demo-app-nodeport --url

# If using kind or other local cluster
curl http://localhost:30000/v1/info
```

## Testing Commands

Once port forwarding is active:

```bash
# Test endpoints
curl http://localhost:3000/v1/info
curl http://localhost:3000/v1/healthcheck
curl http://localhost:3000/v1/users

# Create a user
curl -X POST http://localhost:3000/v1/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","age":30}'

# Trigger crash (for demo purposes)
curl "http://localhost:3000/v1/crash?type=null"
```

## Cleanup Commands

```bash
# Delete v1 resources
kubectl delete -f k8s/v1/

# Delete v2 resources
kubectl delete -f k8s/v2/

# Or delete everything with label
kubectl delete all -l app=demo-app
kubectl delete configmap -l app=demo-app
```

## Useful Debugging Commands

```bash
# Check pod logs
kubectl logs -l app=demo-app --tail=50 -f

# Describe deployment
kubectl describe deployment demo-app

# Get pod details
kubectl describe pods -l app=demo-app

# Check service endpoints
kubectl get endpoints

# Scale deployment
kubectl scale deployment demo-app --replicas=5

# Check resource usage
kubectl top pods -l app=demo-app
```

## Environment Differences

### V1 Features:
- Simple deployment with hardcoded environment variables
- No service exposure (requires port-forward)
- APP_VERSION=1.0.0

### V2 Features:
- ConfigMap for environment management
- Both ClusterIP and NodePort services
- APP_VERSION=2.0.0
- Production-ready setup

### V3 Features:
- Uses helm


## Quick Demo Flow

1. **Deploy V1**: `kubectl apply -f k8s/v1/`
2. **Port Forward**: `kubectl port-forward deployment/demo-app 3000:3000`
3. **Test**: `curl http://localhost:3000/v1/info`
4. **Upgrade to V2**: `kubectl apply -f k8s/v2/`
5. **Use Service**: `kubectl port-forward service/demo-app-service 3000:80`
6. **Show Config**: `kubectl get configmap demo-app-config -o yaml`
7. **Upgrade to V3**
8. **Test endpoint** `https://mybackend.demo.jcroyoaun.com/v1/info`
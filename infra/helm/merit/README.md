# Merit Helm Chart

Deploys the full Merit stack to any Kubernetes cluster.

## Prerequisites

- Kubernetes 1.25+
- Helm 3.10+
- NGINX Ingress Controller (or set `ingress.className` to your controller)
- cert-manager (optional, for automatic TLS)

## Quick Install

```bash
# 1. Create the secrets Kubernetes needs (never commit these)
kubectl create secret generic merit-backend-secret \
  --from-literal=DATABASE_PASSWORD=<db-password> \
  --from-literal=JWT_SECRET=<jwt-secret> \
  --from-literal=STELLAR_SECRET_KEY=<stellar-key>

# 2. Install (staging)
helm upgrade --install merit ./infra/helm/merit \
  -f infra/helm/merit/values-staging.yaml \
  --namespace merit --create-namespace

# 3. Install (production)
helm upgrade --install merit ./infra/helm/merit \
  -f infra/helm/merit/values-prod.yaml \
  --namespace merit --create-namespace
```

## Upgrade

```bash
helm upgrade merit ./infra/helm/merit \
  -f infra/helm/merit/values-prod.yaml \
  --namespace merit
```

## Rollback

```bash
helm rollback merit --namespace merit
```

## Uninstall

```bash
helm uninstall merit --namespace merit
```

## Key Values

| Key                           | Default                      | Description                                        |
| ----------------------------- | ---------------------------- | -------------------------------------------------- |
| `backend.image.tag`           | `latest`                     | Backend image tag                                  |
| `frontend.image.tag`          | `latest`                     | Frontend image tag                                 |
| `backend.autoscaling.enabled` | `true`                       | Enable backend HPA                                 |
| `backend.existingSecret`      | `merit-backend-secret` | K8s secret with DB/JWT/Stellar keys                |
| `postgresql.enabled`          | `true`                       | Deploy bundled PostgreSQL (disable for managed DB) |
| `redis.enabled`               | `true`                       | Deploy bundled Redis (disable for managed Redis)   |
| `ingress.enabled`             | `true`                       | Enable ingress                                     |
| `ingress.className`           | `nginx`                      | Ingress class                                      |

## Health Probes

| Service  | Liveness                  | Readiness                  |
| -------- | ------------------------- | -------------------------- |
| Backend  | `GET /v1/health/liveness` | `GET /v1/health/readiness` |
| Frontend | `GET /api/health`         | `GET /api/health`          |

# NetAnalyst API Documentation

## Base URL

```
http://localhost:3001
```

## Response Envelope

All responses use a standard envelope.

**Success:**
```json
{
  "data": { "..." : "..." }
}
```

**Error:**
```json
{
  "error": {
    "code": "BAD_REQUEST",
    "message": "Human-readable message",
    "details": { "issues": [{ "field": "email", "message": "Invalid email address" }] }
  }
}
```

| Code | HTTP | Meaning |
|------|------|---------|
| `BAD_REQUEST` | 400 | Validation failed or malformed JSON |
| `UNAUTHORIZED` | 401 | Missing/invalid JWT or API key |
| `FORBIDDEN` | 403 | Authenticated, but not allowed to touch this resource |
| `NOT_FOUND` | 404 | Resource or endpoint not found |
| `CONFLICT` | 409 | Resource already exists |
| `INTERNAL_ERROR` | 500 | Unexpected server error |
| `SERVICE_UNAVAILABLE` | 503 | Bot endpoints disabled (`BOT_API_KEY` unset) |

## Authentication

**User endpoints** require a JWT:

```
Authorization: Bearer <token>
```

**Bot endpoints** (`GET /bot/domains`, `POST /log/create`, `POST /alerts/send`) require the shared API key:

```
x-api-key: <BOT_API_KEY>
```

Users can only access their own resources. Endpoints under `/domain/:id/*` and `/alerts/:userId` return `403` for resources that do not belong to the authenticated user.

## Health Check

### GET /health

```json
{
  "data": {
    "status": "ok",
    "message": "NetAnalyst API is running",
    "timestamp": "2026-07-11T10:30:00.000Z"
  }
}
```

---

## Authentication Module

### POST /login

Login with email and passkey to get a JWT (valid for 24h).

**Request:**
```json
{
  "email": "user@example.com",
  "passkey": "password123"
}
```

**Response (200):**
```json
{
  "data": {
    "token": "eyJ...",
    "email": "user@example.com",
    "name": "User Name"
  }
}
```

### POST /user

Register a new user.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "passkey": "secure_password"
}
```

**Response (201):**
```json
{
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "active": true,
    "createdAt": "2026-07-11T10:00:00.000Z"
  }
}
```

---

## User Management (Bearer)

### GET /user/all

List all users.

### GET /user/:email

Get your own user.

### PUT /user

Update your own user. `passkey` is re-hashed when provided.

### DELETE /user/:email

Delete your own account.

---

## Domain Management (Bearer)

### GET /domain

Get user-domain summary.

**Response (200):**
```json
{
  "data": [
    {
      "name": "John Doe",
      "domains": "google.com, github.com"
    }
  ]
}
```

### GET /domains

List your own domains with IDs (useful para chamadas de analytics).

**Response (200):**
```json
{
  "data": [
    {
      "id": 1,
      "url": "https://example.com",
      "active": true,
      "lastCheck": "2026-07-11T10:00:00.000Z"
    }
  ]
}
```

### POST /domain

Add a new domain to your monitoring list.

**Request:**
```json
{
  "email": "john@example.com",
  "domain": {
    "url": "https://example.com"
  }
}
```

---

## Bot Management (Bearer)

Bots must be registered manually by the client before they start reporting logs.

### POST /bot

Register a new bot.

**Request:**
```json
{
  "ip": "192.0.2.10",
  "region": "sa-east-1",
  "operatorName": "Example ISP",
  "isResidential": true,
  "osInfo": "Linux",
  "version": "1.0.0"
}
```

**Response (201):** the created bot object.

### GET /bot

List registered bots.

### GET /bot/health

Get bot health overview.

**Response (200):**
```json
{
  "data": {
    "bots": [
      {
        "id": 1,
        "ip": "192.0.2.10",
        "region": "sa-east-1",
        "operatorName": "Example ISP",
        "isResidential": true,
        "status": "active",
        "lastSeen": "2026-07-11T10:29:00.000Z",
        "checksLast24h": 1440
      }
    ],
    "summary": {
      "totalBots": 1,
      "active": 1,
      "inactive": 0
    }
  }
}
```

`status` is derived from `lastSeen` in the last 2 minutes.

---

## Analytics (Bearer)

All endpoints accept `?hours=N` (default 24). Analytics exclude error logs (`statusCode 0` or `>= 400`) from latency/TLS/infra calculations, except uptime% which includes every log in the denominator.

### GET /domain/:id/summary?hours=N

```json
{
  "data": {
    "uptimePercent": 99.95,
    "p50Latency": 45.2,
    "p95Latency": 120.5,
    "p99Latency": 210.0,
    "totalChecks": 1000,
    "successfulChecks": 995,
    "errorChecks": 5
  }
}
```

### GET /domain/:id/composition?hours=N

```json
{
  "data": [
    {
      "region": "sa-east-1",
      "avgDnsMs": 12.3,
      "avgConnectMs": 8.5,
      "avgTlsMs": 22.1,
      "avgLatencyMs": 45.2,
      "serverThinkTime": 2.3
    }
  ]
}
```

Unknown bots are grouped under `region: "unknown"` via `LEFT JOIN`.

### GET /domain/:id/by-region?hours=N

```json
{
  "data": [
    {
      "region": "sa-east-1",
      "uptimePercent": 99.95,
      "avgLatencyMs": 45.2,
      "totalChecks": 1000
    }
  ]
}
```

### GET /domain/:id/infra?hours=N

```json
{
  "data": {
    "tlsVersion": "TLSv1.3",
    "tlsIssuer": "Let's Encrypt",
    "serverHeader": "nginx",
    "cdnDetected": true,
    "cdnProvider": "cloudflare"
  }
}
```

`cdnProvider` extracts known providers (`cloudflare`, `cloudfront`, `fastly`, etc.) from the raw CDN header.

---

## Logs (Bearer)

### POST /log

Get logs for a domain. Use `domain_id: 0` for all logs.

---

## Bot Endpoints (x-api-key)

### GET /bot/domains

List active domains to probe.

### POST /log/create

Create a log entry. The bot must be previously registered by IP; if `botIP` matches a registered bot, its `lastSeen` is updated.

**Request:**
```json
{
  "domainId": 1,
  "statusCode": 200,
  "latencyMs": 123.45,
  "method": "HEAD",
  "botIP": "192.0.2.10"
}
```

`statusCode: 0` means unreachable. When `statusCode` is `0` or `>= 400`, the API creates an `error` alert for every domain owner.

---

## Alerts Module

### GET /alerts/:userId?pending=true

Get your own alerts.

**Response (200):**
```json
{
  "data": [
    {
      "id": 1,
      "domainId": 1,
      "userId": 1,
      "type": "error",
      "message": "Domain is down",
      "status": "pending",
      "createdAt": "2026-07-11T10:20:00.000Z",
      "readAt": null,
      "isPending": true
    }
  ]
}
```

`type` can be `error`, `latency`, `regional_degradation` or `bot_health`.

### POST /alerts/send

Manually send an alert via API key.

**Request:**
```json
{
  "userId": 1,
  "domainId": 1,
  "type": "error",
  "domainUrl": "https://example.com",
  "statusCode": 500,
  "message": "Domain returned HTTP 500"
}
```

`domainId` is optional (used for `bot_health` alerts).

---

## Environment Variables

```bash
PORT=3001
DATABASE_URL="postgresql://user:password@localhost:5432/netanalyst"
JWT_SECRET="your-super-secret-key"
BOT_API_KEY="generate-a-long-random-key"
CORS_ORIGIN="http://localhost:3000"

EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
EMAIL_FROM="noreply@netanalyst.com"
```

`JWT_SECRET` is mandatory when `NODE_ENV=production`.

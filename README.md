# NetAnalyst - Real-time Domain Monitoring API

> A scalable, modular monitoring solution for tracking domain health in real-time

## 🚀 Features

- **JWT Authentication** - Secure login/auth without refresh tokens
- **Real-time Logs** - Track domain status, latency, and HTTP codes
- **Email Alerts** - Automatic notifications when domains have issues
- **Port and Adapters Architecture** - Clean, testable, scalable design
- **Modular Structure** - 3 independent modules (Logs, Alerts, Auth)
- **Bot-friendly API** - Endpoints for monitoring bots to push data

## 📋 Quick Start

### Installation

```bash
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Update with your values:
```env
PORT=3001
DATABASE_URL="postgresql://user:pass@localhost:5432/netanalyst"
JWT_SECRET="your-super-secret-key"
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
```

### Database Setup

```bash
npm run prisma:migrate
```

### Build & Run

```bash
npm run build
npm start
# Or for development
npm run dev
```

API will be available at `http://localhost:3001`

## 📚 API Endpoints

### Health Check
- `GET /health` - Check API status

### Authentication
- `POST /login` - Login and get JWT token
- `POST /user` - Register new user

### Users (Protected)
- `GET /user/all` - Get all users
- `GET /user/:email` - Get user by email
- `PUT /user` - Update user
- `DELETE /user/:email` - Delete user

### Domains (Protected)
- `GET /domain` - List user domains
- `POST /domain` - Add domain to monitoring

### Logs
- `POST /log` - Get logs for domain (Protected)
- `POST /log/create` - Bot endpoint to create log

### Alerts
- `GET /alerts/:userId` - Get user alerts (Protected)
- `POST /alerts/send` - Bot endpoint to send alert

[See full API documentation](API.md)

## 🏗️ Architecture

```
app/
├── modules/
│   ├── logs/          # Log management
│   │   ├── domain/    # Business logic
│   │   ├── application/  # Use cases
│   │   ├── infra/     # Database adapters
│   │   └── interfaces/   # HTTP layer
│   │
│   ├── alerts/        # Alert system
│   │   └── [same structure]
│   │
│   └── auth/          # User & domain management
│       └── [same structure]
│
├── shared/
│   ├── services/      # EmailService
│   ├── middlewares/   # authMiddleware
│   ├── types/         # Shared types
│   └── database/      # Prisma client
│
└── app.ts             # Main entry point
```

### Design Pattern: Port and Adapters (Hexagonal)

- **Ports** (Interfaces): Contracts for external dependencies
- **Adapters** (Implementations): Concrete implementations

```
Controller → Service → Repository (Port) → Database (Adapter)
```

Each module is:
- ✅ Independent and testable
- ✅ Can be deployed separately
- ✅ Easy to replace implementations
- ✅ No tight coupling

## 🔐 Authentication Flow

### 1. Register User
```bash
curl -X POST http://localhost:3001/user \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "passkey": "secure_password"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3001/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "passkey": "secure_password"
  }'
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "email": "john@example.com",
  "name": "John Doe"
}
```

### 3. Use Token
```bash
curl -X POST http://localhost:3001/log \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIs..." \
  -H "Content-Type: application/json" \
  -d '{"domain_id": 1}'
```

## 📊 Bot Integration

### Bot Sends Log
```bash
curl -X POST http://localhost:3001/log/create \
  -H "Content-Type: application/json" \
  -d '{
    "domainId": 1,
    "statusCode": 200,
    "latencyMs": 123.45,
    "method": "HEAD"
  }'
```

### Bot Triggers Alert
```bash
curl -X POST http://localhost:3001/alerts/send \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "domainId": 1,
    "domainUrl": "example.com",
    "statusCode": 500,
    "message": "Domain returned HTTP 500"
  }'
```

Alert email is sent automatically!

## 🗄️ Database Schema

```
users
├── id (PK)
├── name
├── email (UNIQUE)
├── passkey
├── active
└── created_at

domains
├── id (PK)
├── url (UNIQUE)
├── active
└── last_check

logs
├── id (PK)
├── domain_id (FK)
├── status_code
├── latency_ms
├── method
└── date

guys (user_domain association)
├── user_id (FK, PK)
└── domain_id (FK, PK)
```

## 🔄 Data Flow

### Frontend/Bot Creates Domain Check
```
Bot (Python)
  ↓
[Domains already in DB]
  ↓
Bot checks domain every N seconds
  ↓
POST /log/create {domainId, statusCode, latencyMs}
  ↓
Log saved in DB
  ↓
IF statusCode >= 400:
  POST /alerts/send {userId, domainId, ...}
    ↓
    Email sent to user
    Alert saved in DB
```

### Frontend Gets Data
```
Frontend (React)
  ↓
POST /login → get JWT token
  ↓
POST /log {domain_id} + Authorization header
  ↓
Get logs sorted by date (most recent first)
```

## 🛡️ Security

- ✅ JWT authentication for protected routes
- ✅ No refresh tokens (keep it simple)
- ✅ Token expires in 24h
- ✅ Email validation
- ✅ Active user check
- ⚠️  Passkey stored plain (use bcrypt in production)

## 📝 Environment Variables

```env
# Server
PORT=3001

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/netanalyst"

# JWT
JWT_SECRET="your-super-secret-key-change-this"

# Email (Gmail example)
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"  # Use app-specific password for Gmail
EMAIL_FROM="noreply@netanalyst.com"
```

## 🐛 Troubleshooting

### "JWT_SECRET not configured"
Set `JWT_SECRET` in `.env`

### "Email not sending"
1. Verify `EMAIL_USER` and `EMAIL_PASSWORD`
2. For Gmail, use [app-specific password](https://support.google.com/accounts/answer/185833)
3. Check email logs

### "Database connection failed"
1. Verify `DATABASE_URL` is correct
2. Ensure PostgreSQL is running
3. Run migrations: `npm run prisma:migrate`

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Run Production Build
```bash
NODE_ENV=production node dist/app.js
```

### Docker (Optional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm ci --production
RUN npm run build
EXPOSE 3001
CMD ["node", "dist/app.js"]
```

## 📖 Documentation

- [Full API Documentation](API.md)
- [Architecture Overview](ARCHITECTURE.md)

## 🔮 Future Enhancements

- [ ] API key authentication for bots
- [ ] WebSocket for real-time log streaming
- [ ] Rate limiting
- [ ] Refresh tokens
- [ ] Data transformation pipeline
- [ ] Caching layer (Redis)
- [ ] Metrics & monitoring (Prometheus)
- [ ] Multi-tenancy support

## 📄 License

MIT

## 👥 Author

NetAnalyst Team

---

**Ready to monitor?** Get started with `npm run build && npm start` 🚀 🌐

A lightweight network monitoring suite designed to track service availability and response latency through automated probes and statistical analysis.

## 🏗 Architecture Overview

The system is currently composed of two decoupled services sharing a common persistence layer:

*   **Monitoring Engine (Python):** An asynchronous probe worker that executes `HEAD` requests (falling back to `GET` for non-compliant servers) every 10 seconds. It includes heuristic logic to distinguish between target host failures and local network outages.
*   **RESTful API (Node.js/Express):** A lightweight interface layer providing access to raw ping logs and aggregated hourly metrics.
*   **Persistence (PostgreSQL):** A relational database for storing user information, domain configurations, and all monitoring logs.

## 🛠 Technical Roadmap

The project is evolving from a simple monitoring script into a robust application. The following features are currently under development:

*   [ ] **Type-Safe Backend:** Full migration from JavaScript to **TypeScript** for improved developer experience and runtime reliability.
*   [ ] **Relational Migration:** Transitioning from MongoDB to **PostgreSQL** using **Prisma ORM** to enforce relational integrity for user-specific monitoring configurations. This includes a more structured API for managing users and domains.
*   [ ] **Schema Validation:** Implementation of **Zod** for strict runtime validation of inbound payloads and environment variables.
*   [ ] **Frontend Dashboard:** A **Next.js** dynamic interface for real-time data visualization and domain management.
*   [ ] **Authentication Layer:** Secure user management and multi-tenant domain registration.
*   [ ] **Alerting System:** Webhook integrations (Telegram/Discord) for automated downtime notifications.

## 🚀 Getting Started

### Prerequisites

- Python 3.11+
- Node.js 20+
- PostgreSQL Instance (Local or Cloud)

### Installation

```bash
# Install Monitoring Engine dependencies
pip install -r monitor/requirements.txt

# Install API dependencies
npm install
```

### Configuration

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://user:password@host:port/database?schema=public"
PORT=3000
```

### Running

```bash
# Monitor
cd monitor
python main.py

# API
npm run dev
```

## Endpoints

```
USERS
GET /user/all
GET /user/get
POST /user/create
PUT /user/update
DELETE /user/delete

DOMAINS
GET /domain/all
POST /domain/create
```

---

## Built with

<p align="center">
  <!-- Linguagens -->
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" width="50" title="Python" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="50" title="TypeScript" />

  <!-- Runtime -->
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" width="50" title="Node.js" />

  <!-- Framework -->
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" width="50" title="Express" />

  <!-- Banco -->
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" width="50" title="PostgreSQL" />

  <!-- ORM -->
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg" width="50" title="Prisma" />
</p>

## License

[MIT](LICENSE)
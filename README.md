# 🚀 AI Dev Club Community Website

A full-stack web application for the AI Developer Community built with React, FastAPI, and PostgreSQL.

## 📋 Tech Stack

### Frontend
- **React** with Vite + TypeScript
- **TailwindCSS** for styling
- **Yarn** package manager

### Backend
- **FastAPI** (Python 3.11)
- **SQLAlchemy** ORM
- **Alembic** for database migrations
- **PostgreSQL** 15

### DevOps
- **Docker** & **Docker Compose**
- Multi-container orchestration

## 🛠️ Prerequisites

- Docker Desktop installed
- Docker Compose V2+

## 🚀 Quick Start

1. **Clone the repository** (if not already done)

2. **Create environment file**
   ```bash
   cp .env.example .env
   ```

3. **Build and run all services**
   ```bash
   docker compose up --build
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs
   - Database: localhost:5432

## 📁 Project Structure

```
ai-dev-community/
├── frontend/                # React + Vite + TypeScript
│   ├── src/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── backend/                 # FastAPI
│   ├── app/
│   │   ├── api/            # API routes
│   │   ├── models/         # Database models
│   │   ├── schemas/        # Pydantic schemas
│   │   ├── core/           # Core configuration
│   │   └── main.py
│   ├── alembic/            # Database migrations
│   ├── Dockerfile
│   └── requirements.txt
├── db/
│   ├── data/               # PostgreSQL data (gitignored)
│   └── init.sql            # Database initialization
├── docker-compose.yml
├── .env.example
└── README.md
```

## 🔧 Environment Variables

See `.env.example` for all available configuration options:

- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret key for JWT authentication
- `CORS_ORIGINS` - Allowed CORS origins
- `VITE_API_URL` - Backend API URL for frontend

## 📡 API Endpoints

### Health Check
- `GET /api/health` - Check backend status

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Events
- `GET /api/events` - List all events
- `POST /api/events` - Create new event
- `GET /api/events/{id}` - Get event details

## 🧪 Testing

### Health Check Test

The frontend automatically checks backend connectivity on load and displays:
- ✅ "Backend connected" - if backend is running
- ❌ Error message - if backend is unreachable

### Manual API Test

```bash
curl http://localhost:8000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2025-10-16T..."
}
```

## 🗄️ Database Migrations

### Create a new migration
```bash
docker compose exec backend alembic revision --autogenerate -m "migration message"
```

### Apply migrations
```bash
docker compose exec backend alembic upgrade head
```

## 🛑 Stopping the Application

```bash
docker compose down
```

To remove volumes as well:
```bash
docker compose down -v
```

## 🔄 Development Workflow

Both frontend and backend support hot-reload:
- Frontend: Changes in `frontend/src` automatically refresh
- Backend: Changes in `backend/app` automatically restart server

## 📝 Adding New Features

### Frontend Component
1. Create component in `frontend/src/components/`
2. Import and use in `App.tsx`

### Backend Route
1. Create route file in `backend/app/api/`
2. Register in `backend/app/main.py`

### Database Model
1. Create model in `backend/app/models/`
2. Generate migration: `alembic revision --autogenerate`
3. Apply migration: `alembic upgrade head`

## 🐛 Troubleshooting

### Port already in use
```bash
# Find and kill process using the port
# Windows PowerShell:
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Database connection issues
```bash
# Check database logs
docker compose logs db

# Restart database
docker compose restart db
```

### Clear everything and restart
```bash
docker compose down -v
docker compose up --build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👥 Community

Join the AI Dev Club community to learn, share, and build amazing AI projects together!

---

**Happy Coding! 🎉**

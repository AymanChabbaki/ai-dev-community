# 🚀 Quick Start Guide

## Prerequisites
- Docker Desktop installed and running
- No other services running on ports 5173, 8000, or 5432

## Start the Application

```powershell
# Navigate to project directory
cd C:\Users\HP\Desktop\ai-dev-community

# Start all services (first time - will build images)
docker compose up --build

# Subsequent runs (no rebuild needed)
docker compose up
```

## Stop the Application

```powershell
# Stop all services (Ctrl+C in the terminal, then)
docker compose down

# Stop and remove volumes (reset database)
docker compose down -v
```

## Access Points

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:5173 | React application |
| Backend API | http://localhost:8000 | FastAPI server |
| API Docs | http://localhost:8000/docs | Interactive API documentation |
| Database | localhost:5432 | PostgreSQL (use a DB client) |

## Database Credentials

```
Host: localhost
Port: 5432
Database: ai_dev_club
Username: postgres
Password: postgres
```

## Testing the Setup

### 1. Check Backend Health
```powershell
curl http://localhost:8000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2025-10-16T...",
  "service": "AI Dev Club API"
}
```

### 2. Check Frontend
- Open http://localhost:5173
- You should see "Backend connected ✅" in the header
- Sample events should be displayed

### 3. Test API Endpoints

**Get all events:**
```powershell
curl http://localhost:8000/api/events
```

**Register a new user:**
```powershell
curl -X POST http://localhost:8000/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"test@example.com\",\"username\":\"testuser\",\"password\":\"password123\",\"full_name\":\"Test User\"}'
```

## Development Tips

### View Logs
```powershell
# All services
docker compose logs

# Specific service
docker compose logs frontend
docker compose logs backend
docker compose logs db

# Follow logs (live)
docker compose logs -f backend
```

### Restart a Service
```powershell
docker compose restart backend
docker compose restart frontend
```

### Access Container Shell
```powershell
# Backend shell
docker compose exec backend bash

# Frontend shell
docker compose exec frontend sh

# Database shell
docker compose exec db psql -U postgres -d ai_dev_club
```

### Database Migrations

**Create a new migration:**
```powershell
docker compose exec backend alembic revision --autogenerate -m "Add new table"
```

**Apply migrations:**
```powershell
docker compose exec backend alembic upgrade head
```

**Rollback migration:**
```powershell
docker compose exec backend alembic downgrade -1
```

## Troubleshooting

### Port Already in Use
```powershell
# Find process using port 5173
netstat -ano | findstr :5173

# Kill process (replace <PID> with actual process ID)
taskkill /PID <PID> /F
```

### Database Connection Failed
```powershell
# Check database is running
docker compose ps

# Check database logs
docker compose logs db

# Restart database
docker compose restart db
```

### Frontend Not Loading
```powershell
# Check if node_modules are installed
docker compose exec frontend ls node_modules

# Rebuild frontend
docker compose up --build frontend
```

### Clear Everything and Start Fresh
```powershell
# Stop all containers and remove volumes
docker compose down -v

# Remove all images
docker compose down --rmi all

# Rebuild everything
docker compose up --build
```

## File Locations for Editing

### Frontend Code
- Main app: `frontend/src/App.tsx`
- Styles: `frontend/src/index.css`
- Config: `frontend/vite.config.ts`

### Backend Code
- API routes: `backend/app/api/`
- Models: `backend/app/models/`
- Config: `backend/app/core/config.py`

### Database
- Init script: `db/init.sql`
- Data: `db/data/` (auto-generated)

## Environment Variables

Edit `.env` file to change configuration:

```env
# Database
DATABASE_URL=postgresql://postgres:postgres@db:5432/ai_dev_club
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=ai_dev_club

# Backend
JWT_SECRET=supersecret
CORS_ORIGINS=http://localhost:5173

# Frontend
VITE_API_URL=http://localhost:8000
```

**Note:** After changing `.env`, restart services:
```powershell
docker compose down
docker compose up
```

## Next Steps

1. ✅ Run `docker compose up --build`
2. ✅ Open http://localhost:5173
3. ✅ Check "Backend connected ✅" status
4. ✅ View sample events
5. 🎯 Start building your features!

## Common Development Workflow

1. **Make changes** to frontend or backend code
2. **Save files** - hot reload will update automatically
3. **Check browser/logs** for errors
4. **Test API** using http://localhost:8000/docs
5. **Commit changes** to git

Happy coding! 🎉

# Restart Backend Server Script

## The Issue
The backend server is using an old cached version of the database schema. After running the migration that added the `role` enum, the server needs to be restarted.

## Solution

### Option 1: Restart using Docker Compose (Recommended)
```powershell
# Stop the backend container
docker-compose restart backend

# Or restart all services
docker-compose restart
```

### Option 2: Restart the uvicorn process
If you're running it manually:
1. Press `Ctrl+C` in the terminal running uvicorn
2. Start it again:
```powershell
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Option 3: Using PowerShell stop/start scripts
```powershell
# Stop
.\stop.ps1

# Start
.\start.ps1
```

## Verify It Works
After restarting, try logging in again:
- Email: `admin@aidevclub.com`
- The login should work and return the role information

## Why This Happens
SQLAlchemy loads enum definitions when the application starts. When you add new columns or change enums via migrations, the running application doesn't automatically detect these changes. A restart forces SQLAlchemy to re-read the database schema.

## Quick Test
```bash
# Test login endpoint
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@aidevclub.com", "password": "your_password"}'
```

Should return:
```json
{
  "access_token": "eyJ...",
  "token_type": "bearer"
}
```

The JWT token will now include the `role` field!

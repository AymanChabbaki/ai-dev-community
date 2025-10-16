# 🔍 Verification Checklist

Use this checklist to verify everything is working correctly.

## ✅ Pre-Flight Checks

- [ ] Docker Desktop is installed
- [ ] Docker Desktop is running
- [ ] No services running on port 5173
- [ ] No services running on port 8000
- [ ] No services running on port 5432

## 🚀 Startup Verification

### Step 1: Start Services
```powershell
cd C:\Users\HP\Desktop\ai-dev-community
docker compose up --build
```

- [ ] Database container starts (ai_dev_club_db)
- [ ] Database shows "database system is ready to accept connections"
- [ ] Backend container starts (ai_dev_club_backend)
- [ ] Backend shows "Application startup complete"
- [ ] Frontend container starts (ai_dev_club_frontend)
- [ ] Frontend shows "ready in" message with local URL

### Step 2: Check Container Status
In a new PowerShell window:
```powershell
docker compose ps
```

Expected output - all should show "running":
- [ ] ai_dev_club_db (healthy)
- [ ] ai_dev_club_backend (running)
- [ ] ai_dev_club_frontend (running)

## 🌐 Frontend Verification

### Open Frontend
Navigate to: http://localhost:5173

- [ ] Page loads successfully
- [ ] Shows "AI Dev Club Community" header
- [ ] Shows "Backend connected ✅" badge in green
- [ ] Shows "Upcoming Events" section
- [ ] Displays 2 sample events:
  - [ ] "AI Dev Club Kickoff"
  - [ ] "Introduction to Machine Learning"
- [ ] Events show date, location, and attendee info
- [ ] "Register Now" buttons are visible
- [ ] Footer shows copyright and API URL

### UI Features
- [ ] Gradient background displays correctly
- [ ] Cards have hover effects
- [ ] Icons display properly
- [ ] Responsive layout works
- [ ] Dark mode styling looks good

## 🔌 Backend API Verification

### Health Check
```powershell
curl http://localhost:8000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2025-...",
  "service": "AI Dev Club API"
}
```

- [ ] Returns status 200
- [ ] JSON response with "status": "ok"
- [ ] Includes timestamp
- [ ] Includes service name

### API Documentation
Navigate to: http://localhost:8000/docs

- [ ] Swagger UI loads
- [ ] Shows all API endpoints:
  - [ ] GET /api/health
  - [ ] POST /api/auth/register
  - [ ] POST /api/auth/login
  - [ ] GET /api/events
  - [ ] POST /api/events
  - [ ] GET /api/events/{event_id}
  - [ ] PUT /api/events/{event_id}
  - [ ] DELETE /api/events/{event_id}

### Test Get Events
```powershell
curl http://localhost:8000/api/events
```

- [ ] Returns array of events
- [ ] Contains 2 events
- [ ] Each event has: id, title, description, event_date, location, max_attendees

### Test User Registration
```powershell
curl -X POST http://localhost:8000/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"test@example.com\",\"username\":\"testuser\",\"password\":\"password123\",\"full_name\":\"Test User\"}'
```

- [ ] Returns status 201 (Created)
- [ ] Returns user object with id
- [ ] Password is not returned in response

## 🗄️ Database Verification

### Connect to Database
```powershell
docker compose exec db psql -U postgres -d ai_dev_club
```

### Check Tables
```sql
\dt
```

- [ ] Shows 'users' table
- [ ] Shows 'events' table
- [ ] Shows 'event_registrations' table

### Check Sample Data
```sql
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM events;
```

- [ ] Users table has 2 records
- [ ] Events table has 2 records

### Check Specific Data
```sql
SELECT email, username, is_superuser FROM users;
```

- [ ] Shows admin@aidevclub.com
- [ ] Shows john@example.com

```sql
SELECT title, location FROM events;
```

- [ ] Shows "AI Dev Club Kickoff"
- [ ] Shows "Introduction to Machine Learning"

Exit psql:
```sql
\q
```

## 🔄 Hot Reload Verification

### Frontend Hot Reload
1. Open `frontend/src/App.tsx`
2. Change the title text
3. Save the file

- [ ] Browser automatically refreshes
- [ ] New text appears without manual reload

### Backend Hot Reload
1. Open `backend/app/api/health.py`
2. Add a field to the return object
3. Save the file

- [ ] Backend logs show "Detected file change"
- [ ] Server automatically restarts
- [ ] New field appears in response

## 🔒 CORS Verification

Open browser console on http://localhost:5173

- [ ] No CORS errors in console
- [ ] API requests succeed
- [ ] No "blocked by CORS policy" messages

## 📊 Performance Checks

### Frontend Load Time
- [ ] Initial load < 3 seconds
- [ ] Hot reload < 1 second

### Backend Response Time
```powershell
curl -w "\nTime: %{time_total}s\n" http://localhost:8000/api/health
```

- [ ] Response time < 500ms

### Database Connection
- [ ] Backend connects to database successfully
- [ ] No connection timeout errors in logs

## 🧹 Cleanup Test

### Stop Services
```powershell
docker compose down
```

- [ ] All containers stop gracefully
- [ ] No error messages

### Restart Services
```powershell
docker compose up
```

- [ ] All services restart successfully
- [ ] Data persists (events still show)
- [ ] Frontend still shows "Backend connected ✅"

### Full Reset Test
```powershell
docker compose down -v
docker compose up --build
```

- [ ] All services rebuild
- [ ] Database reinitializes with sample data
- [ ] Application works as expected

## 📝 Logs Verification

### Check Logs
```powershell
# All logs
docker compose logs

# Backend logs
docker compose logs backend

# Frontend logs
docker compose logs frontend

# Database logs
docker compose logs db
```

- [ ] No critical errors
- [ ] No connection failures
- [ ] Services started successfully

## ✅ Final Verification

All checks passed:
- [ ] Frontend loads and displays correctly
- [ ] Backend API responds to all endpoints
- [ ] Database contains sample data
- [ ] Health check shows "Backend connected ✅"
- [ ] Events display on frontend
- [ ] API documentation accessible
- [ ] Hot reload works for both services
- [ ] No CORS errors
- [ ] Services can be stopped and restarted
- [ ] Data persists across restarts

## 🎉 Success Criteria

If all items are checked:
- ✅ Your application is fully functional!
- ✅ All three services are communicating properly
- ✅ Database is initialized correctly
- ✅ Frontend-backend integration works
- ✅ You're ready to start development!

---

## 🐛 If Something Failed

See `QUICKSTART.md` for troubleshooting tips, or check:

1. **Docker logs:** `docker compose logs [service]`
2. **Container status:** `docker compose ps`
3. **Port conflicts:** `netstat -ano | findstr :<port>`
4. **Environment variables:** Check `.env` file

Common fixes:
```powershell
# Restart everything
docker compose restart

# Rebuild everything
docker compose down
docker compose up --build

# Nuclear option (full reset)
docker compose down -v --rmi all
docker compose up --build
```

---

**Happy Testing! 🚀**

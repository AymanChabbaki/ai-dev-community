# AI Dev Club Community Website

Full-stack application structure created successfully! 🎉

## Project Structure

```
ai-dev-community/
├── frontend/                      # React + Vite + TypeScript + TailwindCSS
│   ├── src/
│   │   ├── App.tsx               # Main application component
│   │   ├── main.tsx              # Entry point
│   │   ├── index.css             # Global styles with Tailwind
│   │   └── vite-env.d.ts         # TypeScript declarations
│   ├── Dockerfile                # Frontend container
│   ├── package.json              # Dependencies
│   ├── vite.config.ts            # Vite configuration
│   ├── tailwind.config.js        # Tailwind CSS config
│   ├── tsconfig.json             # TypeScript config
│   └── index.html                # HTML template
│
├── backend/                       # FastAPI + Python
│   ├── app/
│   │   ├── api/                  # API routes
│   │   │   ├── health.py         # Health check endpoint
│   │   │   ├── auth.py           # Authentication routes
│   │   │   └── events.py         # Events CRUD routes
│   │   ├── models/               # SQLAlchemy models
│   │   │   ├── user.py           # User model
│   │   │   └── event.py          # Event model
│   │   ├── schemas/              # Pydantic schemas
│   │   │   ├── user.py           # User schemas
│   │   │   └── event.py          # Event schemas
│   │   ├── core/                 # Core configuration
│   │   │   ├── config.py         # Settings
│   │   │   ├── database.py       # Database connection
│   │   │   └── security.py       # Authentication utilities
│   │   └── main.py               # FastAPI application
│   ├── alembic/                  # Database migrations
│   │   ├── env.py                # Alembic environment
│   │   └── script.py.mako        # Migration template
│   ├── Dockerfile                # Backend container
│   ├── requirements.txt          # Python dependencies
│   └── alembic.ini               # Alembic configuration
│
├── db/
│   ├── init.sql                  # Database initialization with seed data
│   └── data/                     # PostgreSQL data (gitignored)
│
├── docker-compose.yml            # Multi-container orchestration
├── .env                          # Environment variables
├── .env.example                  # Environment template
├── .gitignore                    # Git ignore rules
└── README.md                     # Documentation

```

## Quick Start

1. Make sure Docker Desktop is running

2. Navigate to the project directory:
   ```powershell
   cd C:\Users\HP\Desktop\ai-dev-community
   ```

3. Start all services:
   ```powershell
   docker compose up --build
   ```

4. Access the application:
   - **Frontend**: http://localhost:5173
   - **Backend API**: http://localhost:8000
   - **API Docs**: http://localhost:8000/docs
   - **Database**: localhost:5432

## Features Implemented

### Frontend ✅
- React 18 with TypeScript
- Vite for fast development
- TailwindCSS for styling
- Environment variable support (VITE_API_URL)
- Health check integration with visual status
- Events display from API
- Responsive design with dark mode support
- Beautiful UI with gradient cards and animations

### Backend ✅
- FastAPI framework
- PostgreSQL with SQLAlchemy ORM
- Alembic migrations ready
- JWT authentication setup
- API endpoints:
  - `GET /api/health` - Health check
  - `POST /api/auth/register` - User registration
  - `POST /api/auth/login` - User login
  - `GET /api/events` - List events
  - `POST /api/events` - Create event
  - `GET /api/events/{id}` - Get event
  - `PUT /api/events/{id}` - Update event
  - `DELETE /api/events/{id}` - Delete event

### Database ✅
- PostgreSQL 15 Alpine
- Automated initialization with init.sql
- Sample users and events
- UUID primary keys
- Proper indexing
- Foreign key relationships

### Docker Setup ✅
- Three services: frontend, backend, db
- Health checks for database
- Volume persistence
- Hot reload for both frontend and backend
- Proper dependency ordering
- Shared network

## What's Next?

The application is ready to run! When you execute `docker compose up --build`:

1. PostgreSQL will start and initialize the database with sample data
2. Backend will connect to the database and start the API server
3. Frontend will build and start the development server
4. You'll see a "Backend connected ✅" badge on the homepage
5. Sample events will be displayed from the database

## Sample Data Included

- 2 sample users (admin and john)
- 2 sample events (AI Dev Club Kickoff and ML Workshop)
- Password for sample users: `password` (hashed with bcrypt)

Enjoy building with AI Dev Club! 🚀

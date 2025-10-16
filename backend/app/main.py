from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api import health, auth, events, badges, registrations, polls, forms

app = FastAPI(
    title="AI Dev Club API",
    description="Backend API for AI Developer Community",
    version="1.0.0"
)

# Print configuration on startup (for debugging)
print(f"🔧 Configuration loaded:")
print(f"   DATABASE_URL: {settings.DATABASE_URL}")
print(f"   CORS_ORIGINS: {settings.CORS_ORIGINS}")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(health.router, prefix="/api", tags=["Health"])
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(events.router, prefix="/api/events", tags=["Events"])
app.include_router(badges.router, prefix="/api/badges", tags=["Badges"])
app.include_router(registrations.router, prefix="/api/registrations", tags=["Event Registrations"])
app.include_router(polls.router, prefix="/api/polls", tags=["Polls"])
app.include_router(forms.router, prefix="/api/forms", tags=["Forms"])

@app.get("/")
async def root():
    return {
        "message": "Welcome to AI Dev Club API",
        "docs": "/docs",
        "version": "1.0.0"
    }

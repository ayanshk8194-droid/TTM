from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
from database import engine, Base
from models.models import User, Project, Task, ProjectMember, TaskComment, ActivityLog
from routers import auth, tasks, projects, activities
from socketio import ASGIApp
from sockets.events import sio

# Load environment variables
load_dotenv()

# Create all database tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(
    title="Team Task Manager API",
    description="A full-stack task management application with role-based access control",
    version="1.0.0",
    docs_url="/api-docs",
    openapi_url="/api/openapi.json"
)

# Add CORS middleware FIRST, before routes
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=".*",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(tasks.router)
app.include_router(projects.router)
app.include_router(activities.router)

# Health check endpoint
@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "Team Task Manager API"}

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to Team Task Manager API",
        "docs": "/api-docs",
        "api_version": "1.0.0"
    }

# Wrap FastAPI app with Socket.io for ASGI compatibility
asgi_app = ASGIApp(sio, app, static_files={})

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(asgi_app, host="0.0.0.0", port=port)

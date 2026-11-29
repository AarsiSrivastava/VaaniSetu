from fastapi import FastAPI
from app.routers.auth import router as auth_router
from app.core.database import Base, engine
from app.models.user import User
from app.models.timetable import Timetable
from app.routers.users import router as users_router
from app.routers.student import router as student_router
from fastapi.middleware.cors import CORSMiddleware
from app.routers.assistant import router as assistant_router
from app.routers.timetable import router as timetable_router

# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(title="VaaniSetu API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_router)
app.include_router(users_router)
app.include_router(student_router)
app.include_router(assistant_router)
app.include_router(timetable_router)
@app.get("/")
def root():
    return {
        "message": "Welcome to VaaniSetu",
        "status": "API is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
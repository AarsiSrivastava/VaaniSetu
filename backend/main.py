from fastapi import FastAPI
from app.routers.auth import router as auth_router
from app.core.database import Base, engine
from app.models.user import User


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(title="VaaniSetu API")
app.include_router(auth_router)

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
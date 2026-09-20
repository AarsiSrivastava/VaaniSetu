from fastapi import FastAPI

app = FastAPI(title="VaaniSetu API")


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

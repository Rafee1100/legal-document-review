from fastapi import FastAPI
from middleware import setup_middleware
from routes import router

app = FastAPI()

setup_middleware(app)

app.include_router(router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

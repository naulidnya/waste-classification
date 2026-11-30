
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import CORS_ORIGINS
from app.routers import predict
from app.services.loader import load_models


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.models = load_models()
    yield
    app.state.models.clear()


app = FastAPI(
    title="Waste Classification API",
    description="Waste classification using EfficientNet-B0 with and without GLCM",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(predict.router)


@app.get("/")
def root():
    return {"message": "Welcome to Waste Classification API"}

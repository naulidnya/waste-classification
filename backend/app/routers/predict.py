
from fastapi import APIRouter, UploadFile, File, HTTPException, Request
from PIL import Image, UnidentifiedImageError
from io import BytesIO

from app.services.inference import predict_image

router = APIRouter(prefix="/api", tags=["Prediction"])


@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "Waste Classification API is running"
    }


@router.post("/predict")
async def classify_image(
    request: Request,
    file: UploadFile = File(...)
):
    try:
        contents = await file.read()
        image = Image.open(BytesIO(contents)).convert("RGB")

        models = request.app.state.models

        results = predict_image(image, models)

        return results

    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Invalid image file"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

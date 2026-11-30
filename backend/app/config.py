
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_DIR = BASE_DIR / "models"

# EfficientNet-B0 models
MODEL_BASE_PATH = MODEL_DIR / "efficientnetb0.keras"
MODEL_GLCM_PATH = MODEL_DIR / "efficientnetb0+glcm.keras"
INFERENCE_BUNDLE_PATH = (
    BASE_DIR / "inferences" /
    "inference_bundle_sample1500_glcmLevel32.joblib"
)

# Image configuration
IMAGE_SIZE = 224

# GLCM configuration
GLCM_LEVELS = 32

GLCM_ANGLES = [
    0.0,
    3.141592653589793 / 4,
    3.141592653589793 / 2,
    3 * 3.141592653589793 / 4
]

# Harus sama dengan konfigurasi saat training
GLCM_PROPS = [
    "contrast",
    "dissimilarity",
    "homogeneity",
    "energy",
    "correlation",
    "ASM"
]

# Mengikuti urutan class_names dari inference bundle
CLASS_NAMES = [
    "Battery",
    "Biological",
    "Cardboard",
    "Clothes",
    "Diapers",
    "Egg Packaging",
    "Foil",
    "Glass",
    "Metal",
    "Paper",
    "Plastic",
    "Shoes",
    "Textile Trash"
]

CORS_ORIGINS = [
    "http://localhost:5173"
]

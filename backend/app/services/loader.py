
import sys
import joblib
import tensorflow as tf

from app.config import (
    MODEL_BASE_PATH,
    MODEL_GLCM_PATH,
    INFERENCE_BUNDLE_PATH
)


# Kompatibilitas class ExperimentConfig dari notebook training
class ExperimentConfig:
    pass


setattr(
    sys.modules["__main__"],
    "ExperimentConfig",
    ExperimentConfig
)


def load_models():
    print("Loading EfficientNet-B0 models...")

    # Load EfficientNet-B0 tanpa GLCM
    model_base = tf.keras.models.load_model(
        MODEL_BASE_PATH,
        compile=False
    )

    print("EfficientNet-B0 without GLCM loaded!")

    # Load EfficientNet-B0 dengan GLCM
    model_glcm = tf.keras.models.load_model(
        MODEL_GLCM_PATH,
        compile=False
    )

    print("EfficientNet-B0 with GLCM loaded!")

    # Load inference bundle
    print("Loading GLCM inference bundle...")

    bundle = joblib.load(INFERENCE_BUNDLE_PATH)

    scaler = bundle["scaler"]

    print("GLCM scaler loaded!")
    print("GLCM levels:", bundle["glcm_levels"])
    print("Number of GLCM features:", len(scaler.mean_))

    return {
        "without_glcm": model_base,
        "with_glcm": model_glcm,
        "scaler": scaler
    }

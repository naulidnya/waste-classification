
import numpy as np

from app.config import CLASS_NAMES
from app.services.preprocessing import (
    preprocess_image,
    extract_glcm_features
)


def predict_image(image, models):

    # 1. Preprocessing gambar
    processed_image = preprocess_image(image)

    # 2. Ekstraksi fitur GLCM
    glcm_features = extract_glcm_features(image)

    # 3. Prediksi EfficientNet-B0 tanpa GLCM
    predictions_base = models["without_glcm"].predict(
        processed_image,
        verbose=0
    )[0]

    # 4. Standardisasi fitur GLCM
    glcm_scaled = models["scaler"].transform(
        glcm_features
    ).astype("float32")

    # 5. Prediksi EfficientNet-B0 + GLCM
    predictions_glcm = models["with_glcm"].predict(
        {
            "image": processed_image,
            "glcm": glcm_scaled
        },
        verbose=0
    )[0]

    # 6. Format hasil prediksi
    def get_result(predictions):

        index = int(np.argmax(predictions))

        probabilities = {
            CLASS_NAMES[i]: float(predictions[i])
            for i in range(len(CLASS_NAMES))
        }

        top_indices = np.argsort(predictions)[::-1][:3]

        top_3 = [
            {
                "class": CLASS_NAMES[i],
                "confidence": float(predictions[i])
            }
            for i in top_indices
        ]

        return {
            "predicted_class": CLASS_NAMES[index],
            "confidence": float(predictions[index]),
            "probabilities": probabilities,
            "top_3": top_3
        }

    return {
        "without_glcm": get_result(predictions_base),
        "with_glcm": get_result(predictions_glcm)
    }

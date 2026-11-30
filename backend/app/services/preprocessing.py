
import numpy as np
import cv2

from skimage.feature import graycomatrix, graycoprops
from PIL import Image

from app.config import (
    IMAGE_SIZE,
    GLCM_ANGLES,
    GLCM_PROPS,
    GLCM_LEVELS
)


def preprocess_image(image: Image.Image) -> np.ndarray:
    """
    Preprocessing gambar untuk EfficientNet-B0.
    Mengikuti preprocessing gambar saat training:
    RGB -> resize 224x224 -> float32.
    """

    # Convert image ke RGB
    image = image.convert("RGB")

    # Convert ke NumPy array
    image_array = np.array(image)

    # Resize langsung ke 224x224
    image_array = cv2.resize(
        image_array,
        (IMAGE_SIZE, IMAGE_SIZE),
        interpolation=cv2.INTER_AREA
    )

    # Float32 tanpa normalisasi manual.
    # Preprocessing EfficientNet sudah ada di dalam model.
    image_array = image_array.astype("float32")

    # Tambahkan batch dimension
    image_array = np.expand_dims(image_array, axis=0)

    return image_array


def extract_glcm_features(image: Image.Image) -> np.ndarray:
    """
    Ekstraksi 24 fitur GLCM sesuai konfigurasi training.
    """

    # Convert ke RGB
    rgb_img = np.array(image.convert("RGB"))

    # Resize menggunakan INTER_AREA
    if rgb_img.shape[:2] != (IMAGE_SIZE, IMAGE_SIZE):
        rgb_img = cv2.resize(
            rgb_img,
            (IMAGE_SIZE, IMAGE_SIZE),
            interpolation=cv2.INTER_AREA
        )

    # Convert ke grayscale
    gray = cv2.cvtColor(
        rgb_img,
        cv2.COLOR_RGB2GRAY
    )

    # Quantization menjadi 32 levels
    if GLCM_LEVELS < 256:
        quant_factor = 256 // GLCM_LEVELS
        gray = (gray // quant_factor).astype(np.uint8)

    # Hitung GLCM
    glcm = graycomatrix(
        gray,
        distances=[1],
        angles=GLCM_ANGLES,
        levels=GLCM_LEVELS,
        symmetric=True,
        normed=True
    )

    # Ekstraksi 6 properties × 4 angles = 24 fitur
    features = np.hstack([
        graycoprops(glcm, prop).ravel()
        for prop in GLCM_PROPS
    ]).astype("float32")

    # Tambahkan batch dimension
    return np.expand_dims(features, axis=0)


import os
import joblib
import numpy as np

from dataclasses import dataclass, field
from typing import List, Optional, Tuple
from datetime import datetime
from zoneinfo import ZoneInfo


# Definisi ExperimentConfig dari notebook training
@dataclass
class ExperimentConfig:
    data_dir: str = "/content/drive/MyDrive/resized_224x224"
    base_output_dir: str = "/content/drive/MyDrive/hasil_comvis"
    timezone: str = "Asia/Jakarta"

    seed: int = 42
    img_size: int = 224
    dropout_rate: float = 0.3
    early_stop_patience: int = 5
    use_mixed_precision: bool = True

    samples_per_class_list: List[Optional[int]] = field(
        default_factory=lambda: [None]
    )
    batch_size_list: List[int] = field(default_factory=lambda: [32])
    epochs_list: List[int] = field(default_factory=lambda: [25])
    learning_rate_list: List[float] = field(default_factory=lambda: [1e-3])
    glcm_dense_units_list: List[int] = field(default_factory=lambda: [32])
    glcm_levels_list: List[int] = field(default_factory=lambda: [32])

    glcm_props: List[str] = field(
        default_factory=lambda: [
            "contrast",
            "dissimilarity",
            "homogeneity",
            "energy",
            "correlation",
            "ASM"
        ]
    )

    glcm_angles: List[float] = field(
        default_factory=lambda: [
            0.0,
            np.pi / 4,
            np.pi / 2,
            3 * np.pi / 4
        ]
    )

    img_extensions: Tuple[str, ...] = (
        ".jpg", ".jpeg", ".png", ".bmp", ".webp"
    )

    def get_today_dir(self):
        timestamp_str = datetime.now(
            ZoneInfo(self.timezone)
        ).strftime("%Y-%m-%d_%H:%M:%S")

        return os.path.join(self.base_output_dir, timestamp_str)


# Load bundle
bundle_path = "inferences/inference_bundle_sample1500_glcmLevel32.joblib"

bundle = joblib.load(bundle_path)

print("\n=== BUNDLE BERHASIL DIBACA ===")
print("Keys:", bundle.keys())
print("Class names:", bundle["class_names"])
print("GLCM levels:", bundle["glcm_levels"])
print("Scaler:", type(bundle["scaler"]))

print("\n=== SCALER INFORMATION ===")
print("Mean:", bundle["scaler"].mean_)
print("Scale:", bundle["scaler"].scale_)

print("\n=== GLCM CONFIGURATION ===")
print("Image size:", bundle["config"].img_size)
print("GLCM properties:", bundle["config"].glcm_props)
print("GLCM angles:", bundle["config"].glcm_angles)

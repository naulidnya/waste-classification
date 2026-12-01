<div align="center">

# ♻️ Waste Classification System

**Smart 13-Class Waste Recognition comparing EfficientNet-B0 vs. EfficientNet-B0 + GLCM**

[![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://www.tensorflow.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-supported-waste-categories">Categories</a> •
  <a href="#-model-architecture--pipeline">Architecture</a> •
  <a href="#-model-evaluation">Evaluation</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-api-reference">API Reference</a>
</p>

</div>

---

## 📖 Overview

**Waste Classification System** is a full-stack computer vision web application designed to identify and classify waste materials into **13 distinct categories**. It runs real-time inference on two deep learning models simultaneously and compares their predictions side by side:

1. **EfficientNet-B0** — A pure CNN baseline extracting deep visual representations from `224 × 224` RGB images.
2. **EfficientNet-B0 + GLCM** — A hybrid multimodal architecture combining EfficientNet-B0 visual features with **24 Gray-Level Co-occurrence Matrix (GLCM)** texture features for enhanced material surface recognition.

---

## ✨ Features

- **Side-by-Side Model Comparison** — Evaluates every image with both `EfficientNet-B0` and `EfficientNet-B0 + GLCM`, displaying predicted class, confidence bar, Top-3 predictions, and model agreement status.
- **Flexible Image Input** — Supports both **file upload** (drag-and-drop / browse) and **live camera capture** directly in the browser.
- **Built-in Model Evaluation Viewer** — Interactive tabs displaying each model's **Confusion Matrix** and **Accuracy & Loss Training Curves**.
- **Prediction History** — Automatically stores up to the 20 most recent classifications in browser `localStorage`, with one-click clearing.
- **Interactive API Docs** — Auto-generated OpenAPI/Swagger UI served by FastAPI at `/docs`.

---

## 🗂️ Supported Waste Categories

The models classify waste images into **13 categories**:

| # | Category | # | Category | # | Category |
| :-: | :--- | :-: | :--- | :-: | :--- |
| 1 | 🔋 **Battery** | 6 | 🥚 **Egg Packaging** | 11 | 🧴 **Plastic** |
| 2 | 🌱 **Biological** | 7 | 🥫 **Foil** | 12 | 👟 **Shoes** |
| 3 | 📦 **Cardboard** | 8 | 🍾 **Glass** | 13 | 🧵 **Textile Trash** |
| 4 | 👕 **Clothes** | 9 | ⚙️ **Metal** | | |
| 5 | 🧷 **Diapers** | 10 | 📄 **Paper** | | |

---

## 🧠 Model Architecture & Pipeline

```mermaid
flowchart LR
    A["Input Image (RGB)"] --> B["Resize 224×224 (INTER_AREA, float32)"]
    B --> C["EfficientNet-B0"]
    B --> D["EfficientNet-B0 Backbone"]

    A --> E["Grayscale + 32-Level Quantization"]
    E --> F["GLCM Feature Extraction (6 props × 4 angles = 24)"]
    F --> G["StandardScaler"]
    G --> H["Dense(32) + BatchNorm"]

    D --> I["Concatenate → Dropout(0.3) → Dense(13)"]
    H --> I

    C --> J["Predictions (Without GLCM)"]
    I --> K["Predictions (With GLCM)"]
```

### Model Specifications

| Parameter | EfficientNet-B0 | EfficientNet-B0 + GLCM |
| :--- | :--- | :--- |
| **Image Input Shape** | `(None, 224, 224, 3)` | `(None, 224, 224, 3)` |
| **Texture Input Shape** | — | `(None, 24)` |
| **Output Shape** | `(None, 13)` | `(None, 13)` |
| **Training Setup** | 25 epochs · 1,500 samples/class | 25 epochs · 1,500 samples/class |
| **GLCM Quantization Levels** | — | `32` (`256 // 32`) |
| **GLCM Dense Units** | — | `32` + `BatchNormalization` |
| **GLCM Properties (6)** | — | `contrast`, `dissimilarity`, `homogeneity`, `energy`, `correlation`, `ASM` |
| **GLCM Angles (4)** | — | `0° (0)`, `45° (π/4)`, `90° (π/2)`, `135° (3π/4)` (`distance = 1`, symmetric, normed) |
| **Feature Scaling** | Internal EfficientNet rescaling/norm | Internal EfficientNet rescaling/norm + `StandardScaler` for GLCM |
| **Data Augmentation (Train)** | `RandomFlip`, `RandomRotation` | `RandomFlip`, `RandomRotation` |

<details>
<summary>🔍 View detailed layer architecture &amp; inference bundle inspection</summary>

#### EfficientNet-B0 Layers
```text
Input:  image (None, 224, 224, 3)
Output: (None, 13)

Layers:
1. image           (InputLayer)
2. augmentation    (Sequential: RandomFlip, RandomRotation)
3. efficientnetb0  (Functional — includes internal Rescaling & Normalization)
4. dropout         (Dropout, rate=0.3)
5. dense           (Dense, units=13)
```

#### EfficientNet-B0 + GLCM Layers
```text
Inputs: image (None, 224, 224, 3), glcm (None, 24)
Output: (None, 13)

Layers:
1. image                (InputLayer)
2. glcm                 (InputLayer)
3. augmentation         (Sequential: RandomFlip, RandomRotation)
4. dense                (Dense, units=32)
5. efficientnetb0       (Functional — includes internal Rescaling & Normalization)
6. batch_normalization  (BatchNormalization)
7. concatenate          (Concatenate)
8. dropout              (Dropout, rate=0.3)
9. dense_1              (Dense, units=13)
```

#### Inference Bundle (`backend/inferences/inference_bundle_sample1500_glcmLevel32.joblib`)
- **Keys**: `scaler`, `class_names`, `config`, `glcm_levels`
- **Scaler**: `sklearn.preprocessing.StandardScaler` fitted on 24 GLCM features
- **GLCM Levels**: `32`
- **Image Size**: `224`

</details>

---

## 📊 Model Evaluation

### Confusion Matrix

| EfficientNet-B0 | EfficientNet-B0 + GLCM |
| :---: | :---: |
| ![EfficientNet-B0 Confusion Matrix](frontend/public/images/evaluation/confusionMatrix/cm_efficientnetb0_epoch25_sample1500_glcmDenseUnitnone_glcmLevelnone.png) | ![EfficientNet-B0 + GLCM Confusion Matrix](frontend/public/images/evaluation/confusionMatrix/cm_efficientnetb0_glcm_epoch25_sample1500_glcmDenseUnit32_glcmLevel32.png) |

### Accuracy & Loss Curves

| EfficientNet-B0 | EfficientNet-B0 + GLCM |
| :---: | :---: |
| ![EfficientNet-B0 Training Curves](frontend/public/images/evaluation/trainingCurves/curve_efficientnetb0_epoch25_sample1500_glcmDenseUnitnone_glcmLevelnone.png) | ![EfficientNet-B0 + GLCM Training Curves](frontend/public/images/evaluation/trainingCurves/curve_efficientnetb0_glcm_epoch25_sample1500_glcmDenseUnit32_glcmLevel32.png) |

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Python 3.12, FastAPI, Uvicorn, TensorFlow (CPU), OpenCV (`opencv-python-headless`), scikit-image, scikit-learn, Joblib, NumPy, Pillow |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4 |

---

## 📁 Project Structure

```text
waste-classification/
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   │   └── predict.py          # /api/health & /api/predict endpoints
│   │   ├── services/
│   │   │   ├── inference.py        # Dual-model prediction & Top-3 formatting
│   │   │   ├── loader.py           # Keras models & GLCM scaler loader
│   │   │   └── preprocessing.py    # 224×224 resizing & 24-feature GLCM extractor
│   │   ├── config.py               # Paths, class names, GLCM & CORS config
│   │   └── main.py                 # FastAPI app entrypoint & lifespan
│   ├── inferences/
│   │   └── inference_bundle_sample1500_glcmLevel32.joblib
│   ├── models/
│   │   ├── efficientnetb0.keras
│   │   └── efficientnetb0+glcm.keras
│   ├── .python-version             # Pinned Python 3.12 version for uv
│   ├── check_bundle.py             # Utility script to inspect inference bundle
│   ├── check_models.py             # Utility script to inspect Keras model layers
│   ├── pyproject.toml              # Project metadata & dependencies (uv)
│   ├── requirements.txt            # Pip dependencies (standard venv fallback)
│   └── uv.lock                     # Locked dependency versions for uv
├── frontend/
│   ├── public/
│   │   └── images/evaluation/      # Confusion matrices & training curve plots
│   ├── src/
│   │   ├── components/             # Upload, camera, comparison, charts & history
│   │   ├── pages/Home.tsx          # Main landing & classifier page
│   │   ├── services/predictionService.ts
│   │   └── types/prediction.ts
│   ├── package.json
│   └── vite.config.ts
├── start.bat                       # One-click launcher for Windows
└── start.sh                        # One-command launcher for macOS & Linux
```

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.12** (recommended for TensorFlow compatibility) or **[uv](https://docs.astral.sh/uv/)** (automatically manages Python 3.12)
- **Node.js 20+** and **npm**
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/naulidnya/waste-classification.git
cd waste-classification
```

### 2. Quick Start (Recommended)

Use the included launcher script to automatically set up the Python 3.12 virtual environment (`uv` with fallback to `py -3.12` / `python3.12`), install missing dependencies, create `frontend/.env`, and start both the **FastAPI backend (`:8000`)** and **Vite frontend (`:5173`)**:

**Windows:**
Double-click `start.bat` in File Explorer, or run from terminal:
```powershell
.\start.bat
```

**macOS / Linux:**
```bash
chmod +x start.sh
./start.sh
```
*(Or run directly with `bash start.sh`.)*

Once started:
- **Web App**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://127.0.0.1:8000](http://127.0.0.1:8000)
- **Swagger API Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

### 3. Manual Setup (Alternative)

If you prefer running the backend and frontend manually in separate terminals:

#### Backend (FastAPI)

Navigate to the `backend` folder and choose one of the two Python setup options below (**Option A** using `uv` or **Option B** using standard `venv`):

##### Option A: Using `uv` (Recommended — Fast & Cross-Platform)

`uv` works identically across Windows, macOS, and Linux. It reads `.python-version`, `pyproject.toml`, and `uv.lock` to automatically set up Python 3.12 and install locked dependencies without manual environment activation:

```bash
cd backend
uv sync
uv run uvicorn app.main:app --reload --port 8000
```

##### Option B: Using Standard Python `venv` (`py -3.12` / `python3.12`)

**Windows (PowerShell / CMD):**
```powershell
cd backend
py -3.12 -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

**macOS / Linux:**
```bash
cd backend
python3.12 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

Verify that the backend is running:
- **Root**: [http://127.0.0.1:8000](http://127.0.0.1:8000)
- **Health Check**: [http://127.0.0.1:8000/api/health](http://127.0.0.1:8000/api/health)
- **Swagger API Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

#### Frontend (React + Vite)

Open a new terminal, navigate to the `frontend` folder, configure the API URL, install packages, and start the dev server:

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` with the backend URL:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

> **Note:** CORS in `backend/app/config.py` allows `http://localhost:5173` by default. If your frontend runs on a different port or host, add it to `CORS_ORIGINS`.

### 4. Optional: Inspect Models & Inference Bundle

From the `backend/` directory:

```bash
# Using uv
uv run python check_models.py   # Inspect input/output shapes and layers of both .keras models
uv run python check_bundle.py   # Inspect GLCM scaler statistics, class names, and training config

# Or inside an activated venv
python check_models.py
python check_bundle.py
```

---

## 📡 API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Welcome message |
| `GET` | `/api/health` | Service health check |
| `POST` | `/api/predict` | Classify an uploaded image (`multipart/form-data`, field: `file`) |

### Example Request

```bash
curl -X POST "http://127.0.0.1:8000/api/predict" \
  -H "accept: application/json" \
  -F "file=@sample_plastic.jpg"
```

### Example Response

```json
{
  "without_glcm": {
    "predicted_class": "Plastic",
    "confidence": 0.9642,
    "probabilities": {
      "Battery": 0.0004,
      "Biological": 0.0011,
      "Plastic": 0.9642
    },
    "top_3": [
      { "class": "Plastic", "confidence": 0.9642 },
      { "class": "Glass", "confidence": 0.0185 },
      { "class": "Foil", "confidence": 0.0079 }
    ]
  },
  "with_glcm": {
    "predicted_class": "Plastic",
    "confidence": 0.9815,
    "probabilities": {
      "Battery": 0.0002,
      "Biological": 0.0006,
      "Plastic": 0.9815
    },
    "top_3": [
      { "class": "Plastic", "confidence": 0.9815 },
      { "class": "Glass", "confidence": 0.0102 },
      { "class": "Foil", "confidence": 0.0041 }
    ]
  }
}
```

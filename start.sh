#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$ROOT_DIR/backend"
FRONTEND_DIR="$ROOT_DIR/frontend"

echo "======================================================"
echo "  Waste Classification System - Launcher (macOS/Linux)"
echo "======================================================"
echo ""

# Check Node.js / npm
if ! command -v npm >/dev/null 2>&1; then
    echo "[ERROR] npm not found. Please install Node.js 20+ from https://nodejs.org/"
    exit 1
fi

# Detect or create Python virtual environment
VENV_DIR=""
if [ -x "$BACKEND_DIR/.venv/bin/python" ]; then
    VENV_DIR=".venv"
    echo "[Backend] Found existing virtual environment: backend/.venv"
elif [ -x "$BACKEND_DIR/venv/bin/python" ]; then
    VENV_DIR="venv"
    echo "[Backend] Found existing virtual environment: backend/venv"
else
    if command -v uv >/dev/null 2>&1; then
        echo "[Backend] Creating Python 3.12 virtual environment with uv..."
        (cd "$BACKEND_DIR" && uv venv --python 3.12)
        VENV_DIR=".venv"
    elif command -v python3.12 >/dev/null 2>&1; then
        echo "[Backend] Creating Python 3.12 virtual environment with python3.12..."
        (cd "$BACKEND_DIR" && python3.12 -m venv venv)
        VENV_DIR="venv"
    else
        echo "[ERROR] Neither 'uv' nor 'python3.12' was found."
        echo "        Install uv: https://docs.astral.sh/uv/"
        echo "        Or Python 3.12: https://www.python.org/downloads/"
        exit 1
    fi
fi

PYTHON_BIN="$BACKEND_DIR/$VENV_DIR/bin/python"

# Install backend dependencies if needed
if ! "$PYTHON_BIN" -c "import fastapi, uvicorn, tensorflow" >/dev/null 2>&1; then
    echo "[Backend] Installing dependencies from requirements.txt..."
    if command -v uv >/dev/null 2>&1; then
        uv pip install --python "$PYTHON_BIN" -r "$BACKEND_DIR/requirements.txt"
    else
        "$PYTHON_BIN" -m pip install -r "$BACKEND_DIR/requirements.txt"
    fi
else
    echo "[Backend] Dependencies already installed."
fi

# Ensure frontend/.env exists
if [ ! -f "$FRONTEND_DIR/.env" ]; then
    echo "[Frontend] Creating frontend/.env with VITE_API_URL=http://127.0.0.1:8000"
    printf 'VITE_API_URL=http://127.0.0.1:8000\n' > "$FRONTEND_DIR/.env"
fi

# Install frontend dependencies if needed
if [ ! -d "$FRONTEND_DIR/node_modules" ]; then
    echo "[Frontend] Installing npm dependencies..."
    (cd "$FRONTEND_DIR" && npm install)
else
    echo "[Frontend] Dependencies already installed."
fi

BACKEND_PID=""
FRONTEND_PID=""

cleanup() {
    echo ""
    echo "Stopping servers..."
    if [ -n "$BACKEND_PID" ] && kill -0 "$BACKEND_PID" 2>/dev/null; then
        kill "$BACKEND_PID" 2>/dev/null || true
    fi
    if [ -n "$FRONTEND_PID" ] && kill -0 "$FRONTEND_PID" 2>/dev/null; then
        kill "$FRONTEND_PID" 2>/dev/null || true
    fi
    wait 2>/dev/null || true
}

trap cleanup INT TERM EXIT

echo ""
echo "Starting Backend (FastAPI) and Frontend (Vite)..."
echo "  - Frontend : http://localhost:5173"
echo "  - Backend  : http://127.0.0.1:8000"
echo "  - API Docs : http://127.0.0.1:8000/docs"
echo ""
echo "Press Ctrl+C to stop both servers."
echo ""

(cd "$BACKEND_DIR" && "$PYTHON_BIN" -m uvicorn app.main:app --reload --port 8000) &
BACKEND_PID=$!

(cd "$FRONTEND_DIR" && npm run dev) &
FRONTEND_PID=$!

wait "$BACKEND_PID" "$FRONTEND_PID"

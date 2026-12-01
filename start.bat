@echo off
setlocal EnableExtensions

set "ROOT_DIR=%~dp0"
set "BACKEND_DIR=%ROOT_DIR%backend"
set "FRONTEND_DIR=%ROOT_DIR%frontend"

echo ==================================================
echo   Waste Classification System - Launcher (Windows)
echo ==================================================
echo.

REM Check Node.js / npm
where npm >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm not found. Please install Node.js 20+ from https://nodejs.org/
    goto :fail
)

REM Choose backend runner: prefer uv (uv sync + uv run), fallback to py -3.12 + venv
where uv >nul 2>&1
if not errorlevel 1 (
    if exist "%BACKEND_DIR%\pyproject.toml" goto :backend_uv
)
goto :backend_venv

:backend_uv
echo [Backend] uv detected. Syncing environment with uv sync...
pushd "%BACKEND_DIR%"
uv sync
if errorlevel 1 (
    popd
    echo [ERROR] uv sync failed.
    goto :fail
)
popd
set "BACKEND_CMD=uv run uvicorn app.main:app --reload --port 8000"
goto :setup_frontend

:backend_venv
if exist "%BACKEND_DIR%\venv\Scripts\python.exe" (
    echo [Backend] Found existing virtual environment: backend\venv
    goto :check_venv_deps
)

py -3.12 --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Neither uv nor Python 3.12 was found.
    echo         Install uv: https://docs.astral.sh/uv/
    echo         Or Python 3.12: https://www.python.org/downloads/
    goto :fail
)

echo [Backend] Creating Python 3.12 virtual environment with py -3.12...
pushd "%BACKEND_DIR%"
py -3.12 -m venv venv
if errorlevel 1 (
    popd
    echo [ERROR] Failed to create virtual environment with py -3.12.
    goto :fail
)
popd

:check_venv_deps
set "PYTHON_EXE=%BACKEND_DIR%\venv\Scripts\python.exe"
"%PYTHON_EXE%" -c "import fastapi, uvicorn, tensorflow" >nul 2>&1
if not errorlevel 1 (
    echo [Backend] Dependencies already installed.
    goto :set_venv_cmd
)

echo [Backend] Installing dependencies from requirements.txt...
"%PYTHON_EXE%" -m pip install -r "%BACKEND_DIR%\requirements.txt"
if errorlevel 1 (
    echo [ERROR] Failed to install backend dependencies.
    goto :fail
)

:set_venv_cmd
set "BACKEND_CMD=venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000"
goto :setup_frontend

:setup_frontend
if not exist "%FRONTEND_DIR%\.env" (
    echo [Frontend] Creating frontend\.env with VITE_API_URL=http://127.0.0.1:8000
    (echo VITE_API_URL=http://127.0.0.1:8000)>"%FRONTEND_DIR%\.env"
)

if exist "%FRONTEND_DIR%\node_modules" (
    echo [Frontend] Dependencies already installed.
    goto :launch
)

echo [Frontend] Installing npm dependencies...
pushd "%FRONTEND_DIR%"
call npm install
if errorlevel 1 (
    popd
    echo [ERROR] Failed to install frontend dependencies.
    goto :fail
)
popd

:launch
echo.
echo Starting Backend (FastAPI) and Frontend (Vite)...
echo.

start "Waste Classification - Backend (FastAPI :8000)" /D "%BACKEND_DIR%" cmd /k "%BACKEND_CMD%"
start "Waste Classification - Frontend (Vite :5173)" /D "%FRONTEND_DIR%" cmd /k "npm run dev"

echo ==================================================
echo   Servers launched in separate terminal windows:
echo   - Frontend : http://localhost:5173
echo   - Backend  : http://127.0.0.1:8000
echo   - API Docs : http://127.0.0.1:8000/docs
echo.
echo   Close those terminal windows (or press Ctrl+C)
echo   when you want to stop the servers.
echo ==================================================
echo.
exit /b 0

:fail
echo.
pause
exit /b 1

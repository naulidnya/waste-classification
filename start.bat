@echo off
setlocal EnableExtensions

set "ROOT_DIR=%~dp0"
set "BACKEND_DIR=%ROOT_DIR%backend"
set "FRONTEND_DIR=%ROOT_DIR%frontend"

echo ==================================================
echo   Waste Classification System - Launcher (Windows)
echo ==================================================
echo.

:: Check Node.js / npm
where npm >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm not found. Please install Node.js 20+ from https://nodejs.org/
    pause
    exit /b 1
)

:: Detect or create Python virtual environment
set "VENV_DIR="
if exist "%BACKEND_DIR%\.venv\Scripts\python.exe" (
    set "VENV_DIR=.venv"
    echo [Backend] Found existing virtual environment: backend\.venv
) else if exist "%BACKEND_DIR%\venv\Scripts\python.exe" (
    set "VENV_DIR=venv"
    echo [Backend] Found existing virtual environment: backend\venv
) else (
    where uv >nul 2>&1
    if not errorlevel 1 (
        echo [Backend] Creating Python 3.12 virtual environment with uv...
        pushd "%BACKEND_DIR%"
        uv venv --python 3.12
        if errorlevel 1 (
            popd
            echo [ERROR] Failed to create virtual environment with uv.
            pause
            exit /b 1
        )
        popd
        set "VENV_DIR=.venv"
    ) else (
        py -3.12 --version >nul 2>&1
        if not errorlevel 1 (
            echo [Backend] Creating Python 3.12 virtual environment with py -3.12...
            pushd "%BACKEND_DIR%"
            py -3.12 -m venv venv
            if errorlevel 1 (
                popd
                echo [ERROR] Failed to create virtual environment with py -3.12.
                pause
                exit /b 1
            )
            popd
            set "VENV_DIR=venv"
        ) else (
            echo [ERROR] Neither 'uv' nor 'Python 3.12 (py -3.12)' was found.
            echo         Install uv: https://docs.astral.sh/uv/
            echo         Or Python 3.12: https://www.python.org/downloads/
            pause
            exit /b 1
        )
    )
)

set "PYTHON_EXE=%BACKEND_DIR%\%VENV_DIR%\Scripts\python.exe"

:: Install backend dependencies if needed
"%PYTHON_EXE%" -c "import fastapi, uvicorn, tensorflow" >nul 2>&1
if errorlevel 1 (
    echo [Backend] Installing dependencies from requirements.txt...
    where uv >nul 2>&1
    if not errorlevel 1 (
        uv pip install --python "%PYTHON_EXE%" -r "%BACKEND_DIR%\requirements.txt"
    ) else (
        "%PYTHON_EXE%" -m pip install -r "%BACKEND_DIR%\requirements.txt"
    )
    if errorlevel 1 (
        echo [ERROR] Failed to install backend dependencies.
        pause
        exit /b 1
    )
) else (
    echo [Backend] Dependencies already installed.
)

:: Ensure frontend/.env exists
if not exist "%FRONTEND_DIR%\.env" (
    echo [Frontend] Creating frontend\.env with VITE_API_URL=http://127.0.0.1:8000
    (echo VITE_API_URL=http://127.0.0.1:8000)>"%FRONTEND_DIR%\.env"
)

:: Install frontend dependencies if needed
if not exist "%FRONTEND_DIR%\node_modules" (
    echo [Frontend] Installing npm dependencies...
    pushd "%FRONTEND_DIR%"
    call npm install
    if errorlevel 1 (
        popd
        echo [ERROR] Failed to install frontend dependencies.
        pause
        exit /b 1
    )
    popd
) else (
    echo [Frontend] Dependencies already installed.
)

echo.
echo Starting Backend (FastAPI) and Frontend (Vite)...
echo.

start "Waste Classification - Backend (FastAPI :8000)" /D "%BACKEND_DIR%" cmd /k "%VENV_DIR%\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000"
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
pause

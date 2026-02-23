@echo off
setlocal
title Restaurant POS Startup Automation

echo --------------------------------------------------
echo   Restaurant POS System - Startup Automation
echo --------------------------------------------------

:: Check for Backend node_modules
if not exist "server\node_modules" (
    echo [WARNING] Backend node_modules not found!
    echo This is required for the POS to run.
    set /p choice="Do you want to attempt automatic installation? (y/n): "
    if /i "%choice%"=="y" (
        echo [INFO] Installing backend dependencies... This may take a few minutes.
        pushd server
        call npm install
        popd
    ) else (
        echo [SKIP] Skipping backend installation.
    )
) else (
    echo [OK] Backend node_modules checked.
)

echo.

:: Check for Frontend node_modules
if not exist "client\node_modules" (
    echo [WARNING] Frontend node_modules not found!
    set /p choice="Do you want to attempt automatic installation? (y/n): "
    if /i "%choice%"=="y" (
        echo [INFO] Installing frontend dependencies... This may take a few minutes.
        pushd client
        call npm install
        popd
    ) else (
        echo [SKIP] Skipping frontend installation.
    )
) else (
    echo [OK] Frontend node_modules checked.
)

echo.
echo Starting Backend and Frontend in separate windows...
echo.

:: Start Backend
start "POS Backend Server" cmd /k "cd server && npm run dev"

:: Start Frontend
start "POS Frontend Client" cmd /k "cd client && npm start"

echo --------------------------------------------------
echo   Servers are launching! 
echo   Backend: http://localhost:5000
echo   Frontend: http://localhost:5173
echo --------------------------------------------------
pause

@echo off
echo ========================================
echo   AI Inventory Management System
echo   Building and Starting Application
echo ========================================
echo.

echo [1/5] Installing dependencies...
cd server
call npm install --silent
if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)

echo [2/5] Seeding database with demo accounts...
call node seed-simple.js
if %errorlevel% neq 0 (
    echo Warning: Database seeding failed
)

echo.
echo ========================================
echo   Demo Accounts Created:
echo ========================================
echo   Admin: admin@college.edu / admin123
echo   Lab Staff: staff@college.edu / staff123
echo   Library: library@college.edu / library123
echo   Sports: sports@college.edu / sports123
echo ========================================
echo.

echo [3/5] Starting MongoDB (if not running)...
echo Please ensure MongoDB is running on localhost:27017
echo.

echo [4/5] Starting server on port 5000...
echo.
echo Server URL: http://localhost:5000
echo.

echo [5/5] Opening browser...
timeout /t 2 /nobreak >nul
start http://localhost:5000

echo.
echo Press Ctrl+C to stop the server
echo.
call npm start
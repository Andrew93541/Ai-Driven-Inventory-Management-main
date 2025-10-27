@echo off
cls
echo ========================================
echo   AI INVENTORY MANAGEMENT SYSTEM
echo   Complete Setup and Launch
echo ========================================
echo.

echo [Step 1/6] Checking MongoDB...
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb://localhost:27017/ai_inventory', {useNewUrlParser: true, useUnifiedTopology: true}).then(() => { console.log('MongoDB is running!'); process.exit(0); }).catch(() => { console.log('ERROR: MongoDB not running!'); console.log('Please start MongoDB first.'); process.exit(1); });" 2>nul
if %errorlevel% neq 0 (
    echo.
    echo ERROR: MongoDB is not running!
    echo Please start MongoDB and try again.
    echo.
    pause
    exit /b 1
)

cd server

echo [Step 2/6] Installing dependencies...
call npm install --silent >nul 2>&1
echo Dependencies installed!

echo [Step 3/6] Creating demo users...
call node seed-simple.js >nul 2>&1
echo Demo users created!

echo [Step 4/6] Creating inventory items...
call node seed-items.js >nul 2>&1
echo Inventory items created!

echo.
echo ========================================
echo   DEMO ACCOUNTS
echo ========================================
echo   Admin:    admin@college.edu / admin123
echo   Lab:      staff@college.edu / staff123
echo   Library:  library@college.edu / library123
echo   Sports:   sports@college.edu / sports123
echo ========================================
echo.

echo [Step 5/6] Starting server...
echo Server starting on http://localhost:5000
echo.

start /B npm start >nul 2>&1

echo [Step 6/6] Opening browser...
timeout /t 3 /nobreak >nul
start http://localhost:5000

echo.
echo ========================================
echo   SERVER IS RUNNING!
echo ========================================
echo   URL: http://localhost:5000
echo   Press Ctrl+C to stop the server
echo ========================================
echo.

pause
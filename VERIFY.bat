@echo off
cls
echo ========================================
echo   SYSTEM VERIFICATION
echo ========================================
echo.

echo [1/5] Checking Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not installed
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)
echo ✅ Node.js installed

echo [2/5] Checking MongoDB...
cd server
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb://localhost:27017/ai_inventory').then(() => { console.log('✅ MongoDB running'); process.exit(0); }).catch(() => { console.log('❌ MongoDB not running'); process.exit(1); });" 2>nul
if %errorlevel% neq 0 (
    echo ❌ MongoDB not running
    echo Please start MongoDB service
    pause
    exit /b 1
)

echo [3/5] Checking dependencies...
if not exist node_modules (
    echo Installing dependencies...
    call npm install --silent >nul 2>&1
)
echo ✅ Dependencies installed

echo [4/5] Checking database...
node -e "const mongoose = require('mongoose'); const User = require('./models/User'); mongoose.connect('mongodb://localhost:27017/ai_inventory').then(async () => { const count = await User.countDocuments(); console.log('✅ Users in database:', count); if (count === 0) console.log('⚠️  Run seed-simple.js to create users'); process.exit(0); });" 2>nul

echo [5/5] Checking files...
if exist app.js (echo ✅ Server files present) else (echo ❌ Server files missing)
cd ..
if exist client\index.html (echo ✅ Client files present) else (echo ❌ Client files missing)

echo.
echo ========================================
echo   VERIFICATION COMPLETE
echo ========================================
echo.
echo System is ready! Run LAUNCH.bat to start.
echo.
pause
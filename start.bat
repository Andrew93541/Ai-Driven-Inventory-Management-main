@echo off
echo ========================================
echo   AI Inventory Management System
echo ========================================
echo.

echo [1/4] Installing dependencies...
cd server
call npm install --silent
if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)

echo [2/4] Seeding database...
call npm run seed --silent
if %errorlevel% neq 0 (
    echo Warning: Database seeding failed, continuing...
)

set /a PORT=5000 + %RANDOM% %% 1000
echo [3/4] Starting server on port %PORT%...
echo.
echo Server will start on: http://localhost:%PORT%
echo Frontend will be available at: http://localhost:%PORT%
echo.
echo Demo Accounts:
echo - Admin: admin@college.edu / admin123
echo - Lab Staff: lab@college.edu / lab123
echo - Library: library@college.edu / library123
echo.
echo Press Ctrl+C to stop the server
echo.

echo [4/4] Launching application...
start http://localhost:%PORT%
set PORT=%PORT% && call npm start
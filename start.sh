#!/bin/bash

echo "========================================"
echo "   AI Inventory Management System"
echo "========================================"
echo

echo "[1/4] Installing dependencies..."
cd server
npm install --silent
if [ $? -ne 0 ]; then
    echo "Error: Failed to install dependencies"
    exit 1
fi

echo "[2/4] Seeding database..."
npm run seed --silent
if [ $? -ne 0 ]; then
    echo "Warning: Database seeding failed, continuing..."
fi

PORT=$((5000 + RANDOM % 1000))
echo "[3/4] Starting server on port $PORT..."
echo
echo "Server will start on: http://localhost:$PORT"
echo "Frontend will be available at: http://localhost:$PORT"
echo
echo "Demo Accounts:"
echo "- Admin: admin@college.edu / admin123"
echo "- Lab Staff: lab@college.edu / lab123"
echo "- Library: library@college.edu / library123"
echo
echo "Press Ctrl+C to stop the server"
echo

echo "[4/4] Launching application..."
if command -v xdg-open > /dev/null; then
    xdg-open http://localhost:$PORT
elif command -v open > /dev/null; then
    open http://localhost:$PORT
fi

PORT=$PORT npm start
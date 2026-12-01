@echo off
title BudgetBuddy Backend Server (Port 5000)
color 0B
echo Starting BudgetBuddy Backend...
cd /d "%~dp0"
if not exist node_modules (
    echo Installing backend dependencies...
    call npm install
)
call npm start
pause

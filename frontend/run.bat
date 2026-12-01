@echo off
title BudgetBuddy Frontend Client (Port 5173)
color 0E
echo Starting BudgetBuddy Frontend...
cd /d "%~dp0"
if not exist node_modules (
    echo Installing frontend dependencies...
    call npm install
)
call npm run dev
pause

@echo off
title Safo AI Cleaner
cd /d "%~dp0"
python app.py
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [Safo AI Cleaner] Error starting app. Make sure Python is installed.
    pause
)

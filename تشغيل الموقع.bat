@echo off
chcp 65001 >nul
title BulkSpeak

cd /d "%~dp0"

echo Starting server...
start "" "http://localhost:4173"

node_modules\.bin\vite preview --port 4173
pause

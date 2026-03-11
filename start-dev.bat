@echo off
title Ecoleed Dev Server
cd /d "%~dp0"
echo.
echo  Iniciando Ecoleed en http://localhost:5173
echo  Presiona Ctrl+C para detener
echo.
npm run dev
pause

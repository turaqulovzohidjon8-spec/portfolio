@echo off
chcp 65001 >nul
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Xato: Node.js topilmadi. https://nodejs.org dan o'rnating.
  pause
  exit /b 1
)

echo Portfolio server ishga tushirilmoqda...
echo Brauzerda oching: http://localhost:3000
echo To'xtatish uchun Ctrl+C bosing.
echo.
node server.js
if errorlevel 1 (
  echo.
  echo Server xatolik bilan to'xtadi.
  pause
)

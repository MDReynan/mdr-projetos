@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Instale o Node.js 22.13 ou superior antes de abrir a demonstracao.
  pause
  exit /b 1
)
node scripts/demo-local.mjs
if errorlevel 1 (
  echo.
  echo A demonstracao nao iniciou. Confira a mensagem acima.
  pause
)

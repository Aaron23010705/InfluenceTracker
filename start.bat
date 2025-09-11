@echo off
echo Iniciando InfluenceTracker...
echo.

echo Instalando dependencias del backend...
cd backend
call npm install
echo.

echo Instalando dependencias del frontend...
cd ..\frontend
call npm install
echo.

echo Iniciando MongoDB (asegurate de que este instalado y configurado)...
echo.

echo Iniciando backend en puerto 3000...
start "Backend" cmd /k "cd backend && npm run dev"

echo Esperando 3 segundos...
timeout /t 3 /nobreak > nul

echo Iniciando frontend en puerto 5173...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo Aplicacion iniciada!
echo Backend: http://localhost:3000
echo Frontend: http://localhost:5173
echo.
pause

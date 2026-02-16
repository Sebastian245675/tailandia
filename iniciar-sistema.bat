@echo off
echo ========================================
echo  Iniciando Sistema Tailandia
echo ========================================
echo.
echo [1/2] Iniciando CMS en puerto 5174...
start cmd /k "cd /d c:\Users\Nadie\tailandi2\cms && npm run dev"
timeout /t 3 /nobreak >nul
echo.
echo [2/2] Iniciando Landing en puerto 5173...
start cmd /k "cd /d c:\Users\Nadie\tailandi2\tailandia && npm run dev"
echo.
echo ========================================
echo  Sistema iniciado correctamente!
echo ========================================
echo.
echo  CMS Admin: http://localhost:5174
echo  Usuario: admin
echo  Password: 123
echo.
echo  Sitio Web: http://localhost:5173
echo.
echo ========================================
echo.
echo Presiona cualquier tecla para cerrar esta ventana...
pause >nul

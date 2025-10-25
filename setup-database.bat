@echo off
echo ==========================================
echo   AdminFlow - Database Setup
echo ==========================================
echo.

REM Buscar PostgreSQL en ubicaciones comunes
set PSQL_PATH=

if exist "C:\Program Files\PostgreSQL\15\bin\psql.exe" (
    set PSQL_PATH=C:\Program Files\PostgreSQL\15\bin\psql.exe
) else if exist "C:\Program Files\PostgreSQL\14\bin\psql.exe" (
    set PSQL_PATH=C:\Program Files\PostgreSQL\14\bin\psql.exe
) else if exist "C:\Program Files\PostgreSQL\16\bin\psql.exe" (
    set PSQL_PATH=C:\Program Files\PostgreSQL\16\bin\psql.exe
)

if "%PSQL_PATH%"=="" (
    echo ERROR: No se encontro PostgreSQL instalado
    echo Por favor instala PostgreSQL o usa Docker
    echo.
    pause
    exit /b 1
)

echo PostgreSQL encontrado en: %PSQL_PATH%
echo.
echo Creando base de datos adminflow_db...
echo.

REM Crear la base de datos
"%PSQL_PATH%" -U postgres -c "CREATE DATABASE adminflow_db;" 2>nul

if %ERRORLEVEL% EQU 0 (
    echo [OK] Base de datos creada exitosamente
) else (
    echo [INFO] La base de datos ya existe o hubo un error
)

echo.
echo Verificando base de datos...
"%PSQL_PATH%" -U postgres -l | findstr adminflow_db

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ==========================================
    echo   BASE DE DATOS LISTA!
    echo ==========================================
    echo.
    echo Ahora puedes ejecutar:
    echo   npm run start:dev
    echo.
) else (
    echo.
    echo ERROR: No se pudo verificar la base de datos
)

pause

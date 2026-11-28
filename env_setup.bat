
@echo off
setlocal EnableExtensions

title OpenCart Hybrid Framework Setup

:: Navigate to the directory where this BAT file exists
cd /d "%~dp0"

echo.
echo ============================================
echo   OpenCart Hybrid Framework Setup
echo ============================================
echo.

echo [1/10] Checking Node.js...
node -v
if errorlevel 1 goto error

echo.
echo [2/10] Checking npm...
call npm -v
if errorlevel 1 goto error

echo.
echo [3/10] Installing dotenv...
call npm install dotenv
if errorlevel 1 goto error

echo.
echo [4/10] Installing Faker...
call npm install @faker-js/faker
if errorlevel 1 goto error

echo.
echo [5/10] Installing Luxon...
call npm install luxon
if errorlevel 1 goto error

echo.
echo [6/10] Installing AJV, CSV Parse and XLSX...
call npm install ajv csv-parse xlsx
if errorlevel 1 goto error

echo.
echo [7/10] Installing Axe Playwright...
call npm install @axe-core/playwright
if errorlevel 1 goto error

echo.
echo [8/10] Installing Allure Playwright...
call npm install allure-playwright
if errorlevel 1 goto error

echo.
echo [9/10] Installing Node Types and MySQL2...
call npm install -D @types/node
if errorlevel 1 goto error

call npm install mysql2
if errorlevel 1 goto error

echo.
echo [10/10] Installing Playwright Browsers...
call npx playwright install
if errorlevel 1 goto error

echo.
echo ============================================
echo   SETUP COMPLETED SUCCESSFULLY!
echo ============================================
echo.
pause
exit /b 0

:error
echo.
echo ============================================
echo   INSTALLATION FAILED!
echo   Check the error displayed above.
echo ============================================
echo.
pause
exit /b 1

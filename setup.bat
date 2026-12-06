@echo off
setlocal EnableExtensions
title Kawan Pendengar - Setup
cd /d "%~dp0"

echo ==========================================
echo  Kawan Pendengar - Setup
echo ==========================================
echo.
echo Folder: "%CD%"
echo.

where node >nul 2>nul
if errorlevel 1 goto :no_node
where npm >nul 2>nul
if errorlevel 1 goto :no_npm

echo [1/3] Memasang dependensi...
call npm install --no-audit --no-fund
if errorlevel 1 goto :install_fail
echo.

echo [2/3] Menyiapkan .env.local...
set "SALT=%RANDOM%%RANDOM%%RANDOM%%RANDOM%"
if exist ".env.local" (
  echo File .env.local sudah ada. Isinya tidak diubah.
) else (
  > ".env.local" echo LLM_DEMO=1
  >> ".env.local" echo IP_HASH_SALT=%SALT%
  echo File .env.local dibuat untuk mode demo.
  echo Untuk AI nyata, isi NINEROUTER_URL dan kunci di file itu.
)
echo.

if /I "%~1"=="--check" (
  echo Mode check selesai. Server tidak dinyalakan.
  exit /b 0
)

echo [3/3] Menjalankan web...
start "Kawan Pendengar" cmd /k "npm run dev -- --hostname 127.0.0.1 --port 3000"
echo Menunggu web siap...
set /a tries=0
:wait_server
set /a tries+=1
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:3000' -TimeoutSec 3; if ($r.StatusCode -ge 200) { exit 0 } } catch { }; exit 1" >nul 2>&1
if not errorlevel 1 goto :server_ready
if %tries% GEQ 20 goto :server_timeout
"%SystemRoot%\System32\ping.exe" -n 2 127.0.0.1 >nul
goto :wait_server

:server_ready
start "" "http://127.0.0.1:3000"
goto :server_open

:server_timeout
echo Web belum merespons. Browser tetap dibuka; cek jendela Kawan Pendengar untuk pesan error.
start "" "http://127.0.0.1:3000"

:server_open
echo.
echo Web berjalan di http://127.0.0.1:3000
echo Tutup jendela Kawan Pendengar untuk menghentikan web.
echo Untuk AI lewat Vercel, buka PANDUAN\01-MENYALAKAN-DAN-MEMATIKAN.md
echo Untuk deploy, buka PANDUAN\04-DEPLOY-KE-VERCEL.md
echo.
pause
exit /b 0

:no_node
echo Node.js tidak ditemukan.
echo Instal Node.js dari https://nodejs.org lalu jalankan file ini lagi.
echo.
pause
exit /b 1

:no_npm
echo npm tidak ditemukan.
echo Instal Node.js dari https://nodejs.org lalu jalankan file ini lagi.
echo.
pause
exit /b 1

:install_fail
echo.
echo Pemasangan dependensi gagal. Periksa pesan di atas.
echo.
pause
exit /b 1

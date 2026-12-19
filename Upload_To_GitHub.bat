@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion
title Upload Media Downloader to GitHub
cd /d "%~dp0"

echo ================================================
echo   Media Downloader - GitHub Upload Helper
echo ================================================
echo.

:: Find git executable (works even if Git is not yet in PATH)
set "GIT_CMD=git"
where git >nul 2>nul
if errorlevel 1 (
  if exist "C:\Program Files\Git\cmd\git.exe" (
    set "GIT_CMD=C:\Program Files\Git\cmd\git.exe"
  ) else if exist "C:\Program Files (x86)\Git\cmd\git.exe" (
    set "GIT_CMD=C:\Program Files (x86)\Git\cmd\git.exe"
  ) else if exist "%LOCALAPPDATA%\Programs\Git\cmd\git.exe" (
    set "GIT_CMD=%LOCALAPPDATA%\Programs\Git\cmd\git.exe"
  ) else (
    echo [ERROR] Git bulunamadi. https://git-scm.com/ adresinden kurun.
    pause
    exit /b 1
  )
)

:: Initialize repo if needed
if not exist ".git" (
  echo [1/5] Git deposu olusturuluyor...
  "%GIT_CMD%" init
  "%GIT_CMD%" branch -M main
) else (
  echo [1/5] Git deposu hazir.
)

:: Configure Git author if missing (prevents "Author identity unknown" error)
for /f "delims=" %%A in ('"%GIT_CMD%" config user.name 2^>nul') do set "GIT_USER=%%A"
if not defined GIT_USER (
  set /p GIT_USER="GitHub kullanici adiniz (Enter = m2rcy): "
  if "!GIT_USER!"=="" set "GIT_USER=m2rcy"
  "%GIT_CMD%" config user.name "!GIT_USER!"
)

for /f "delims=" %%A in ('"%GIT_CMD%" config user.email 2^>nul') do set "GIT_EMAIL=%%A"
if not defined GIT_EMAIL (
  set /p GIT_EMAIL="GitHub e-posta adresiniz (Enter = !GIT_USER!@users.noreply.github.com): "
  if "!GIT_EMAIL!"=="" set "GIT_EMAIL=!GIT_USER!@users.noreply.github.com"
  "%GIT_CMD%" config user.email "!GIT_EMAIL!"
)

echo [2/5] Dosyalar hazirlaniyor (.gitignore ile node_modules ve dist atlanir)...
"%GIT_CMD%" add .

set /p COMMIT_MSG="Commit mesaji (Enter = Initial commit): "
if "!COMMIT_MSG!"=="" set "COMMIT_MSG=Initial commit"

echo [3/5] Degisiklikler kaydediliyor (commit)...
"%GIT_CMD%" diff --cached --quiet
if errorlevel 1 (
  "%GIT_CMD%" commit -m "!COMMIT_MSG!"
  if errorlevel 1 (
    echo [ERROR] Commit sirasinda hata olustu.
    pause
    exit /b 1
  )
) else (
  echo Kaydedilecek yeni degisiklik yok, devam ediliyor...
)

"%GIT_CMD%" branch -M main

:: Set or verify remote origin
set "REMOTE_URL="
for /f "delims=" %%A in ('"%GIT_CMD%" remote get-url origin 2^>nul') do set "REMOTE_URL=%%A"
if not defined REMOTE_URL (
  echo.
  set /p REMOTE_URL="GitHub repo linkini yapistirin (orn: https://github.com/m2rcy/media-downloader.git): "
  if "!REMOTE_URL!"=="" (
    echo [ERROR] Repo linki bos olamaz.
    pause
    exit /b 1
  )
  "%GIT_CMD%" remote add origin "!REMOTE_URL!"
)

echo [4/5] GitHub'a yukleniyor (main)...
"%GIT_CMD%" push -u origin main
if errorlevel 1 (
  echo.
  echo [UYARI] Push basarisiz oldu.
  echo - GitHub giris penceresi ciktiysa giris yapin.
  echo - Repo zaten README iceriyorsa once 'git pull origin main --allow-unrelated-histories' gerekebilir.
  echo - Repo linki dogru mu kontrol edin: !REMOTE_URL!
  pause
  exit /b 1
)

echo.
echo [5/5] Tamamlandi! Kodlar GitHub'a basariyla yuklendi.
echo (Istersen .exe dosyasini GitHub repo sayfasindaki "Releases" bolumune ekleyebilirsin.)
pause

@echo off
title Media Downloader - Launcher
cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
)

echo Starting Media Downloader...
call npm start

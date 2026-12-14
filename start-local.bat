@echo off
REM Nevada Driver Trainer - run on this computer.
REM Starts a tiny local web server (needs Python 3) and opens the site in your browser.
REM Without Python you can also just double-click site\index.html.
cd /d "%~dp0site"
where python >nul 2>nul
if errorlevel 1 (
  echo Python was not found. Opening the site directly from the file instead...
  start "" "%~dp0site\index.html"
  exit /b
)
echo Nevada Driver Trainer is running at http://localhost:8080
echo Leave this window open while you study. Close it to stop.
start "" http://localhost:8080
python -m http.server 8080 --bind 127.0.0.1

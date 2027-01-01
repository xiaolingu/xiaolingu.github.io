@echo off
setlocal
cd /d "%~dp0" || exit /b 1
call bundle exec jekyll serve --config "_config.yml,_config.local.yml"
if errorlevel 1 (
  pause
  exit /b 1
)

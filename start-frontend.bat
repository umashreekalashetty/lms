@echo off
echo Starting LMS Frontend...
cd /d %~dp0frontend
call npm install
call npm run dev

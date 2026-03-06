@echo off
echo Starting LMS Backend...
cd /d %~dp0backend
call npm install
call npm run dev

@echo off
echo ====================================
echo LMS Complete Setup Script
echo ====================================
echo.

echo Step 1: Running database migration...
echo You need to execute this SQL file on your Aiven MySQL database:
echo   backend\src\config\migrations\001_initial_schema.sql
echo.
echo Use MySQL Workbench or this command:
echo mysql -h mysql-1c1807e4-kalashettyumashree-fc5d.i.aivencloud.com -P 22099 -u avnadmin -p defaultdb ^< "backend\src\config\migrations\001_initial_schema.sql"
echo Password: <your-password>
echo.
pause

echo.
echo Step 2: Importing course data from Excel...
cd backend
call npx ts-node --skipProject src/config/seeds/import-lms-courses.ts "..\LMS_Courses_With_Clickable_Links.xlsx"

echo.
echo ====================================
echo Setup Complete!
echo ====================================
echo.
echo Your servers should be running at:
echo   Backend: http://localhost:5000
echo   Frontend: http://localhost:3001
echo.
echo Open http://localhost:3001 in your browser!
pause

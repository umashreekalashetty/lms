# LMS Setup Guide - Quick Start

## Step 1: Install Backend Dependencies

Open PowerShell in the project root and run:

```powershell
cd backend
Set-ExecutionPolicy -Scope Process Unrestricted
npm install
```

## Step 2: Setup Database

The database connection is already configured in the `.env` file with your Aiven MySQL credentials.

To run the migration SQL:

**Option A: Using MySQL Workbench**
1. Connect to your Aiven MySQL database
2. Open `backend/src/config/migrations/001_initial_schema.sql`
3. Execute the SQL script

**Option B: Using Command Line**
```bash
mysql -h <your-db-host> -P 22099 -u <your-username> -p defaultdb < backend/src/config/migrations/001_initial_schema.sql
```
(Enter password when prompted: <your-password>)

## Step 3: Import Excel Data (Optional)

If you have the "Learning Management System.xlsx" file:

```powershell
cd backend
npm run seed "C:\path\to\Learning Management System.xlsx"
```

## Step 4: Start Backend Server

```powershell
cd backend
npm run dev
```

Backend will be available at: http://localhost:5000

## Step 5: Install Frontend Dependencies

Open a NEW PowerShell window and run:

```powershell
cd frontend
Set-ExecutionPolicy -Scope Process Unrestricted
npm install
```

## Step 6: Start Frontend

```powershell
cd frontend
npm run dev
```

Frontend will be available at: http://localhost:3000

## Testing the Application

1. **Register a new account**: Go to http://localhost:3000/auth/register
2. **Login**: Use your credentials
3. **Browse subjects**: View available courses
4. **Watch videos**: Click on a subject, then start watching videos
5. **Progress tracking**: Your progress is automatically saved

## Troubleshooting

### Backend won't start
- Check if database credentials are correct in `.env`
- Ensure port 5000 is not in use
- Check terminal for error messages

### Frontend won't start  
- Ensure port 3000 is not in use
- Check if backend is running
- Verify `NEXT_PUBLIC_API_URL` in `.env.local`

### Can't connect to database
- Ensure SSL is enabled in connection string
- Check firewall settings
- Verify Aiven database is running

### Excel import fails
- Ensure file path is correct
- Check Excel file has proper columns (see README.md)

## Default Test User

After registration, you can login with:
- Email: (your registered email)
- Password: (your password)

## Video Locking Behavior

- First video is always unlocked
- Complete previous video to unlock next one
- Progress auto-saves every 5 seconds
- Video marks complete when it ends
- Auto-navigates to next video on completion

## API Testing

Test backend endpoints directly:

```bash
# Health check
curl http://localhost:5000/api/health

# Get subjects
curl http://localhost:5000/api/subjects
```

## Next Steps

1. Run both backend and frontend servers
2. Register a test account
3. Import data from Excel if available
4. Test video playback and progress tracking
5. Verify lock/unlock behavior

Enjoy your LMS! 🎓

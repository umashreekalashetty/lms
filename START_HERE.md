# 🎓 LMS - START HERE

Welcome! Your complete Learning Management System has been built. Follow these steps to get it running.

---

## 📋 What You Have

A **production-ready** full-stack LMS with:
- ✅ Backend API (Express + TypeScript + MySQL)
- ✅ Frontend UI (Next.js 14 + TailwindCSS)
- ✅ JWT Authentication with refresh tokens
- ✅ Video progress tracking
- ✅ Content locking logic
- ✅ YouTube integration
- ✅ Excel data import ready

---

## 🚀 Quick Start (5 Steps)

### Step 1: Install Backend Dependencies

Open **PowerShell** and run:

```powershell
cd C:\Users\User\LMS\backend
Set-ExecutionPolicy -Scope Process Unrestricted
npm install
```

Wait for installation to complete (~2-3 minutes).

### Step 2: Setup Database

**Option A: Using MySQL Workbench (Recommended)**
1. Open MySQL Workbench
2. Connect to your Aiven database:
   - Host: `<your-db-host>`
   - Port: `22099`
   - Username: `<your-username>`
   - Password: `<your-password>`
3. Open file: `C:\Users\User\LMS\backend\src\config\migrations\001_initial_schema.sql`
4. Execute the SQL script (lightning bolt icon)

**Option B: Command Line**
```bash
mysql -h <your-db-host> -P 22099 -u <your-username> -p defaultdb < "C:\Users\User\LMS\backend\src\config\migrations\001_initial_schema.sql"
```
Enter password when prompted: `<your-password>`

### Step 3: Start Backend Server

In the same PowerShell window:

```powershell
npm run dev
```

You should see: `Server running on port 5000`

**Leave this terminal running!**

### Step 4: Install Frontend Dependencies

Open a **NEW PowerShell** window and run:

```powershell
cd C:\Users\User\LMS\frontend
Set-ExecutionPolicy -Scope Process Unrestricted
npm install
```

Wait for installation to complete (~3-4 minutes).

### Step 5: Start Frontend

In the new PowerShell window:

```powershell
npm run dev
```

You should see: `Ready in XXXms` and `Local: http://localhost:3000`

---

## ✅ Test It Works!

1. Open browser: **http://localhost:3000**
2. You should see the LMS landing page
3. Click **"Register"**
4. Create an account (use real email for testing)
5. After registration, you'll be redirected to subjects
6. If you imported Excel data, subjects will appear
7. Click a subject → click a video → start learning!

---

## 📊 Import Your Excel Data (Optional)

If you have "Learning Management System.xlsx":

```powershell
cd backend
npm run seed "C:\path\to\Learning Management System.xlsx"
```

This will populate your database with subjects, sections, and videos.

---

## 🎯 Key Features to Test

### 1. User Registration & Login
- Register at: http://localhost:3000/auth/register
- Login at: http://localhost:3000/auth/login
- Tokens auto-refresh every 15 minutes

### 2. Browse Subjects
- View all available courses
- Click to see subject details

### 3. Watch Videos
- Navigate through sections
- YouTube player embedded
- Progress auto-saves every 5 seconds

### 4. Content Locking
- First video always unlocked
- Complete previous video to unlock next
- Try skipping ahead → you'll see lock message

### 5. Auto-Navigation
- Watch video to completion
- Automatically redirects to next video after 2 seconds

---

## 🔧 Troubleshooting

### Backend won't start
**Error:** Database connection failed  
✅ Check credentials in `.env` file  
✅ Ensure database migration ran successfully

**Error:** Port 5000 in use  
✅ Kill process or change PORT in `.env`

### Frontend won't start
**Error:** Module not found  
✅ Run `npm install` in frontend folder

**Error:** Port 3000 in use  
✅ Kill process or change port in `package.json`

### Can't watch videos
**Error:** Video is locked  
✅ Complete the previous video first

**Error:** Video unavailable  
✅ Check YouTube URL is valid

### Token refresh issues
✅ Wait 15+ minutes for access token to expire  
✅ Refresh should happen automatically  
✅ If fails, logout and login again

---

## 📁 Project Structure

```
LMS/
├── backend/              # Express API server
│   ├── src/
│   │   ├── modules/     # Auth, Subjects, Videos, Progress
│   │   ├── middleware/  # Error handling, validation
│   │   ├── utils/       # JWT, password, ordering
│   │   └── config/      # Database, migrations
│   └── .env             # Environment variables
│
├── frontend/            # Next.js React app
│   ├── app/            # Pages
│   ├── components/     # Reusable components
│   ├── store/          # State management (Zustand)
│   └── lib/            # API client
│
├── README.md           # Full documentation
├── SETUP.md           # Detailed setup guide
└── START_HERE.md      # This file
```

---

## 🎓 How Everything Works

### Authentication Flow
1. Register/Login → Get access token (15 min) + refresh token (30 days)
2. Access token stored in localStorage
3. Refresh token stored in cookie + database
4. When access token expires → auto-refresh using refresh token
5. If refresh fails → logout user

### Video Locking Logic
1. All videos ordered globally across sections
2. First video = always unlocked
3. Each subsequent video = locked until previous completed
4. Backend enforces locking (returns 403 if locked)
5. Frontend shows lock message

### Progress Tracking
1. Frontend tracks video position
2. Sends progress to backend every 5 seconds (debounced)
3. Backend caps position at video duration
4. Auto-marks complete when reaches end
5. Progress persists across sessions

---

## 📝 Next Steps

After getting it running:

1. ✅ Test all features manually
2. ✅ Import your Excel data
3. ✅ Create test users
4. ✅ Add more video content
5. ✅ Deploy to production (Render + Vercel)

---

## 🆘 Need Help?

Check these files in order:
1. **START_HERE.md** ← You are here
2. **SETUP.md** - Detailed setup instructions
3. **README.md** - Full technical documentation
4. **TEST_CHECKLIST.md** - Manual testing guide
5. **PROJECT_SUMMARY.md** - Architecture overview

---

## ✨ Success Indicators

You know it's working when:
- ✅ Backend health endpoint responds: http://localhost:5000/api/health
- ✅ Frontend loads at: http://localhost:3000
- ✅ Can register new account
- ✅ Can login with credentials
- ✅ Subjects appear (if data imported)
- ✅ Videos play in browser
- ✅ Progress saves automatically
- ✅ Locking prevents skipping ahead

---

## 🎉 You're Ready!

Your production-grade LMS is complete and ready to use. 

**Start here:** http://localhost:3000

Happy teaching! 🚀

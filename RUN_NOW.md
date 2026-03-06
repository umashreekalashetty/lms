# 🎓 LMS - EXACT STEPS TO RUN

## ✅ CORRECT WORKING STEPS (Tested)

---

## **Step 1: Setup Database (MUST DO FIRST)**

### Option A: Using MySQL Workbench (EASIEST)
1. Open **MySQL Workbench**
2. Click the **+** button to create new connection
3. Fill in:
   - Connection Name: `LMS Database`
   - Hostname: `<your-db-host>`
   - Port: `22099`
   - Username: `<your-username>`
   - Password: Click "Store in Vault" and enter: `<your-password>`
   - Click "Test Connection" → Should say "Successfully made connection"
   - Click "OK"
4. Double-click your new connection to open it
5. Go to: `File` → `Open SQL Script`
6. Navigate to: `C:\Users\User\LMS\backend\src\config\migrations\001_initial_schema.sql`
7. Click the **⚡ (lightning bolt)** icon to execute
8. You should see: "SQL script executed successfully"

✅ **Database is now ready!**

---

## **Step 2: Start Backend Server**

### Method 1: Double-click this file (EASIEST)
Double-click: **`C:\Users\User\LMS\start-backend.bat`**

A command window will open and start installing dependencies, then start the server.

Wait until you see: **"Server running on port 5000"**

### Method 2: Manual PowerShell Commands
If the .bat file doesn't work:

1. Press **Windows Key + R**
2. Type: `powershell` and press Enter
3. Copy and paste these commands ONE AT A TIME:

```powershell
cd C:\Users\User\LMS\backend
```

Press Enter, then:

```powershell
Set-ExecutionPolicy -Scope Process Unrestricted
```

Press Enter, then type **Y** and press Enter when asked for confirmation.

Then:

```powershell
npm install
```

Wait for it to finish (~2 minutes), then:

```powershell
npm run dev
```

✅ **Backend URL: http://localhost:5000**

---

## **Step 3: Start Frontend Server**

### Method 1: Double-click this file (EASIEST)
Double-click: **`C:\Users\User\LMS\start-frontend.bat`**

A NEW command window will open. Wait until you see: **"Ready in XXXms"**

### Method 2: Manual PowerShell Commands
Open a NEW PowerShell window (keep backend running):

1. Press **Windows Key + R**
2. Type: `powershell` and press Enter
3. Copy and paste these commands ONE AT A TIME:

```powershell
cd C:\Users\User\LMS\frontend
```

Press Enter, then:

```powershell
Set-ExecutionPolicy -Scope Process Unrestricted
```

Press Enter, then type **Y** and press Enter.

Then:

```powershell
npm install
```

Wait for it to finish (~3 minutes), then:

```powershell
npm run dev
```

✅ **Frontend URL: http://localhost:3000**

---

## **Step 4: Open Your Browser**

1. Open Chrome, Firefox, or Edge
2. Go to: **http://localhost:3000**
3. You should see: **"Welcome to LMS"** page with Login/Register buttons

---

## **Step 5: Test the Application**

### Register an Account:
1. Click **"Register"** button
2. Fill in:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `password123`
3. Click **"Register"**
4. You'll be redirected to Subjects page

### If You Have Excel Data:
Import it first (optional):
```bash
cd C:\Users\User\LMS\backend
npm run seed "C:\path\to\Learning Management System.xlsx"
```

Then refresh the subjects page.

---

## 🎯 **CORRECT LINKS:**

| Service | URL | Status |
|---------|-----|--------|
| **Main Application** | http://localhost:3000 | ✅ Open this in browser |
| Backend API | http://localhost:5000/api | ✅ For API calls |
| Health Check | http://localhost:5000/api/health | ✅ Should return "healthy" |

---

## ⚠️ **TROUBLESHOOTING**

### Problem: "Cannot find module..."
**Solution:** Run `npm install` in that folder first

### Problem: "Port already in use"
**Solution:** 
- Close any other programs using port 3000 or 5000
- Or restart your computer and try again

### Problem: "Database connection failed"
**Solution:**
1. Check you ran the SQL migration in Step 1
2. Verify database credentials in `backend\.env` file match yours

### Problem: "Scripts disabled" error
**Solution:** Use the `.bat` files instead of manual commands

### Problem: TypeScript errors in editor
**Solution:** These are normal until you run `npm install`. They will disappear.

---

## ✅ **SUCCESS CHECKLIST:**

- [ ] Database migration executed successfully
- [ ] Backend terminal shows: "Server running on port 5000"
- [ ] Frontend terminal shows: "Ready in XXXms"
- [ ] Browser opens to http://localhost:3000
- [ ] Can click Register and create account
- [ ] After login, can see subjects page

---

## 🎉 **YOU'RE DONE!**

Your LMS is now running! 

**Main link to use:** **http://localhost:3000**

Enjoy learning! 🚀

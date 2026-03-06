# Quick Test Checklist

After installing dependencies and starting both servers, test these flows:

## 1. Backend Health Check ✅
```bash
curl http://localhost:5000/api/health
```
Expected: `{"success": true, "data": {"status": "healthy", ...}}`

## 2. Frontend Loads ✅
Visit: http://localhost:3000
Expected: Landing page with Login/Register buttons

## 3. User Registration ✅
1. Click "Register"
2. Fill in name, email, password
3. Submit
Expected: Redirected to subjects page

## 4. User Login ✅
1. Logout (clear localStorage)
2. Go to login page
3. Enter credentials
Expected: Redirected to subjects page

## 5. Browse Subjects ✅
Expected: See list of subjects (may be empty until Excel import)

## 6. View Subject Tree ✅
1. Click on a subject
2. See sidebar with sections and videos
Expected: Hierarchical view with lock icons

## 7. Watch Video ✅
1. Click on first video (should be unlocked)
2. YouTube player loads
3. Video plays
Expected: Can watch video

## 8. Progress Tracking ✅
1. Watch part of video
2. Check browser console for save messages
3. Refresh page
Expected: Video resumes from last position

## 9. Video Completion ✅
1. Watch video to end
2. Wait for auto-complete
Expected: ✓ Completed badge appears

## 10. Auto-Navigation ✅
After video completes:
Expected: Redirects to next video after 2 seconds

## 11. Video Locking ✅
1. Try to access second video without completing first
Expected: "Video Locked" message

## 12. Token Refresh ✅
1. Wait 15+ minutes while watching
2. Continue interacting
Expected: No logout, token refreshes automatically

## Manual Database Check

Connect to MySQL and verify tables exist:
```sql
SHOW TABLES;
-- Should show: users, subjects, sections, videos, enrollments, video_progress, refresh_tokens
```

## Excel Import Test (If you have the file)

```powershell
cd backend
npm run seed "C:\path\to\Learning Management System.xlsx"
```

Then check:
- Subjects appear in UI
- Sections and videos load
- Can navigate through content

## Common Issues & Fixes

### "Cannot connect to database"
✅ Check .env file has correct credentials
✅ Ensure SSL is enabled
✅ Verify Aiven database is running

### "Module not found" errors
✅ Run `npm install` in that folder
✅ Delete node_modules and reinstall

### Port already in use
✅ Kill process on port 3000 or 5000
✅ Or change ports in config files

### CORS errors
✅ Backend running on port 5000
✅ FRONTEND_URL in backend .env matches frontend origin

## Success Indicators

🎉 You should see:
- ✅ Backend health endpoint returns healthy status
- ✅ Frontend loads without errors
- ✅ Can register and login
- ✅ Subjects display (if data imported)
- ✅ Videos play
- ✅ Progress saves
- ✅ Locking works correctly

## If Everything Works

Your LMS is fully functional! Next steps:
1. Import your Excel data
2. Create test users
3. Upload more videos
4. Deploy to production

## If Something Doesn't Work

1. Check terminal for error messages
2. Review SETUP.md troubleshooting section
3. Verify all environment variables are set
4. Ensure database migration ran successfully

Good luck with your LMS! 🚀

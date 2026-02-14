# Fix App Connection Issues

## Problem
- ✅ API works in phone browser (`http://10.10.201.60:5000/api`)
- ❌ App still shows server error when signing in
- ❌ Not working on laptop

## Root Cause
The app was built **before** we updated the API URLs, so it's using **cached old URLs** (localhost).

## ✅ Complete Fix Steps:

### Step 1: Rebuild Frontend with New API URLs

**Important:** You MUST rebuild the app after changing API URLs!

```bash
cd frontend

# Clean old build
rm -rf dist
# OR on Windows PowerShell:
Remove-Item -Recurse -Force dist

# Rebuild with new API URLs
npm run build

# Sync with Capacitor
npx cap sync
```

### Step 2: Restart Backend Server

**Stop current server:**
- Press `Ctrl + C` in backend terminal

**Start again:**
```bash
cd backend
npm start
# OR
npm run dev
```

**Verify it shows:**
```
Server running on port 5000
Server accessible at http://10.10.201.60:5000
```

### Step 3: Clear App Cache on Phone

**On your Android phone:**
1. **Settings** → **Apps** → Find your app ("Mess Management")
2. **Storage** → **Clear Cache**
3. **Storage** → **Clear Data** (if needed)
4. **Uninstall** the app (if already installed)
5. **Reinstall** from Android Studio

### Step 4: Rebuild and Install App

**In Android Studio:**
1. **Build** → **Clean Project**
2. **Build** → **Rebuild Project**
3. **Run** → **Run 'app'** (or click green play button)
4. This will install fresh app on your phone

### Step 5: Test Again

1. **Open app** on phone
2. **Try login** - should work now!

## For Laptop Browser Issue:

### Check What URL Laptop is Using:

**If laptop browser shows error:**
- Make sure you're using: `http://10.10.201.60:5000/api`
- NOT `http://localhost:5000/api` (won't work from phone's network)

**Test on laptop:**
- Open browser
- Go to: `http://10.10.201.60:5000/api`
- Should work if on same network

## Complete Rebuild Checklist:

```bash
# 1. Stop backend server (Ctrl+C)

# 2. Clean and rebuild frontend
cd frontend
Remove-Item -Recurse -Force dist  # Windows
npm run build
npx cap sync

# 3. Restart backend
cd ../backend
npm start

# 4. In Android Studio:
# - Build → Clean Project
# - Build → Rebuild Project  
# - Run → Run 'app'
```

## Verify API URLs Are Correct:

**Check these files have correct IP:**
- ✅ `src/pages/Login.jsx` - Line 63: `http://10.10.201.60:5000/api`
- ✅ `src/pages/student/StudentDashboard.jsx` - Line 10: `http://10.10.201.60:5000/api`
- ✅ `src/pages/Menu.jsx` - Line 3: `http://10.10.201.60:5000/api`
- ✅ `src/pages/munshi/api.js` - Line 1: `http://10.10.201.60:5000/api`

**All should use:** `10.10.201.60` NOT `localhost`

## Debug Steps:

### 1. Check What URL App is Actually Using:

**Add console log in Login.jsx:**
```javascript
console.log("API_URL:", API_URL);
console.log("Login URL:", `${API_URL}/auth/login`);
```

**Check Android Studio Logcat:**
- View → Tool Windows → Logcat
- Filter by your app name
- Look for console.log output

### 2. Test API Endpoint Directly:

**On phone browser:**
- `http://10.10.201.60:5000/api/auth/login`
- Should show error (needs POST), but connection works

**Test login endpoint:**
```bash
# On computer, test:
curl -X POST http://10.10.201.60:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@nitj.ac.in\",\"password\":\"test\"}"
```

### 3. Check Server Logs:

**When you try to login from app, check backend console:**
- Should see: `[Request] POST /api/auth/login`
- If you don't see this, request isn't reaching server

## Common Issues:

### Issue 1: App Still Using Old URL

**Solution:** 
- ✅ Rebuild frontend (`npm run build`)
- ✅ Sync Capacitor (`npx cap sync`)
- ✅ Rebuild in Android Studio
- ✅ Uninstall old app, install fresh

### Issue 2: CORS Error

**Solution:**
- ✅ Already fixed! CORS now allows all origins
- ✅ Restart backend server

### Issue 3: Network Error

**Solution:**
- ✅ Check phone and computer on same Wi-Fi
- ✅ Check firewall allows port 5000
- ✅ Verify IP address: `10.10.201.60`

### Issue 4: Server Not Responding

**Solution:**
- ✅ Check server is running
- ✅ Check server logs for errors
- ✅ Test in browser first: `http://10.10.201.60:5000/api`

## Quick Fix Command Sequence:

```powershell
# Stop backend (Ctrl+C in backend terminal)

# Frontend rebuild
cd frontend
Remove-Item -Recurse -Force dist
npm run build
npx cap sync

# Backend restart  
cd ../backend
npm start

# Then in Android Studio: Clean → Rebuild → Run
```

## After Rebuild:

1. ✅ Uninstall app from phone
2. ✅ Install fresh from Android Studio
3. ✅ Try login
4. ✅ Check Android Studio Logcat for errors
5. ✅ Check backend console for request logs

The key is: **Rebuild everything** after changing API URLs! 🚀

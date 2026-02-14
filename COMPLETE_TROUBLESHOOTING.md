# Complete Troubleshooting - Step by Step

## Let's Fix Everything - Follow These Steps EXACTLY

---

## ✅ Step 1: Verify Backend Server is Running

**Check backend terminal:**
- Should show: `Server running on port 5000`
- Should show: `Server accessible at http://10.10.201.60:5000`

**If NOT running:**
```bash
cd backend
npm start
```

**Wait until you see:** "Server running on port 5000"

---

## ✅ Step 2: Test API from Phone Browser

**On your phone:**
1. Open **Chrome/Safari browser**
2. Go to: `http://10.10.201.60:5000/api`
3. **Should see:** JSON response with API info

**If this DOESN'T work:**
- ❌ Backend not accessible from phone
- ❌ Wrong IP address
- ❌ Different Wi-Fi networks
- ❌ Firewall blocking

**Fix:** Check IP address (`ipconfig`), ensure same Wi-Fi, allow firewall port 5000

**If this WORKS:**
- ✅ Backend is fine
- ✅ Network is fine
- ✅ Problem is in the app

---

## ✅ Step 3: Uninstall App from Phone (CRITICAL!)

**This is the MOST IMPORTANT step!**

1. **On phone:** Settings → Apps → **Mess Management**
2. **Tap "Uninstall"**
3. **Confirm uninstall**

**Why:** The old app has old code. New code only works in NEW app install!

**If you skip this:** Old app keeps running → nothing changes → login still fails

---

## ✅ Step 4: Clean and Rebuild in Android Studio

**In Android Studio:**

1. **Build → Clean Project**
   - Wait until: "BUILD SUCCESSFUL"

2. **Build → Make Project** (or Rebuild Project)
   - Wait until: "BUILD SUCCESSFUL"
   - This takes 1-2 minutes

3. **Click Run button** ▶️ (green play icon)
   - Select your phone
   - Wait for app to install
   - App should open on phone

---

## ✅ Step 5: Check What Error You're Getting

**After installing fresh app:**

1. **Open app** on phone
2. **Try logging in**
3. **Check Logcat** in Android Studio:
   - Filter: `package:com.messproject.app level:error`
   - Look for **red (E) errors**
   - Copy the error message

**Common errors:**

### Error 1: "Mixed Content" or "Failed to fetch"
- **Cause:** App still loading over HTTPS
- **Fix:** Make sure you did Step 3 (uninstall) and Step 4 (rebuild)

### Error 2: "Network request failed"
- **Cause:** Can't reach backend
- **Fix:** Check Step 1 (backend running) and Step 2 (API works in browser)

### Error 3: "Connection refused"
- **Cause:** Backend not accessible
- **Fix:** Check backend is running, check IP address, check firewall

### Error 4: "404 Not Found"
- **Cause:** Wrong API endpoint
- **Fix:** Check API URL in code is `http://10.10.201.60:5000/api`

---

## ✅ Step 6: Verify API URLs in Code

**Check these files have correct IP:**

1. `frontend/src/pages/Login.jsx` - Line 63
   - Should be: `http://10.10.201.60:5000/api`

2. `frontend/src/pages/student/StudentDashboard.jsx` - Line 10
   - Should be: `http://10.10.201.60:5000/api`

3. `frontend/src/pages/Menu.jsx` - Line 3
   - Should be: `http://10.10.201.60:5000/api`

**If wrong:** Update them, then rebuild frontend:
```bash
cd frontend
npm run build
npx cap sync
```

Then rebuild in Android Studio (Step 4)

---

## ✅ Step 7: Check Network Connection

**Verify:**
- ✅ Phone and computer on **same Wi-Fi network**
- ✅ IP address is still `10.10.201.60` (check with `ipconfig`)
- ✅ Firewall allows port 5000

**Test:**
- Phone browser → `http://10.10.201.60:5000/api` → Should work

---

## ✅ Step 8: Check Backend Logs When Logging In

**When you try to login:**

1. **Watch backend terminal**
2. **Should see:** `[Request] POST /api/auth/login`
3. **If you DON'T see this:**
   - Request isn't reaching backend
   - Check network, firewall, IP address

**If you DO see this but get error:**
- Check the error message in backend logs
- Share the error

---

## Quick Checklist - Go Through Each:

- [ ] **Step 1:** Backend server running? (`npm start` in backend folder)
- [ ] **Step 2:** API works in phone browser? (`http://10.10.201.60:5000/api`)
- [ ] **Step 3:** App uninstalled from phone? (Settings → Apps → Uninstall)
- [ ] **Step 4:** Clean → Make → Run in Android Studio?
- [ ] **Step 5:** What error shows in Logcat when you login?
- [ ] **Step 6:** API URLs correct? (`10.10.201.60:5000`)
- [ ] **Step 7:** Same Wi-Fi? IP correct? Firewall allows port 5000?
- [ ] **Step 8:** Backend logs show request when you login?

---

## Most Common Issues:

### Issue 1: Didn't Uninstall Old App
**Symptom:** Changes don't apply, same error
**Fix:** **Uninstall app** → Rebuild → Install fresh

### Issue 2: Backend Not Running
**Symptom:** "Network request failed", "Connection refused"
**Fix:** Start backend: `cd backend && npm start`

### Issue 3: Different Wi-Fi Networks
**Symptom:** API works on computer, not on phone
**Fix:** Ensure phone and computer on **same Wi-Fi**

### Issue 4: Wrong IP Address
**Symptom:** Can't connect to backend
**Fix:** Check IP with `ipconfig`, update all API URLs

### Issue 5: Firewall Blocking
**Symptom:** API works on computer, not on phone
**Fix:** Allow port 5000 in Windows Firewall

---

## What to Share:

**If still not working, share:**

1. **Backend status:** Is it running? What does terminal show?
2. **Phone browser test:** Does `http://10.10.201.60:5000/api` work?
3. **Logcat error:** What red error shows when you login?
4. **Backend logs:** What shows in backend terminal when you login?
5. **Network:** Phone and computer on same Wi-Fi? IP address?

---

## Nuclear Option - Start Fresh:

**If nothing works, try this:**

1. **Stop backend** (Ctrl+C)
2. **Uninstall app** from phone
3. **In Android Studio:** File → Invalidate Caches → Invalidate and Restart
4. **Clean Project** → **Make Project**
5. **Start backend:** `cd backend && npm start`
6. **Run app** from Android Studio
7. **Test login**

---

**Start with Step 1 and go through each step. Don't skip any!** 🚀

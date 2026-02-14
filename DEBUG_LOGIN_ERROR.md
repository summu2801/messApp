# Fix Login Server Error - Step by Step

## 🔍 Let's Debug This Together

Follow these steps **in order** to find and fix the issue:

---

## Step 1: Check Backend Server is Running ✅

**This is the MOST COMMON issue!**

### Check if backend is running:

1. **Open a terminal/command prompt**
2. **Navigate to backend folder:**
   ```bash
   cd backend
   ```
3. **Check if server is running:**
   - Look for a terminal window showing: `Server running on port 5000`
   - If NOT running, start it:
     ```bash
     npm start
     ```
   - You should see:
     ```
     Server running on port 5000
     Server accessible at http://10.10.201.60:5000
     ```

**✅ If server is NOT running → Start it first!**

---

## Step 2: Test API from Phone Browser 📱

**Before testing in app, test in browser:**

1. **On your phone**, open Chrome/Safari browser
2. **Go to:** `http://10.10.201.60:5000/api`
3. **Should see:** JSON response with API info

**If browser works but app doesn't:**
- App is using old cached build
- Need to rebuild app (see Step 3)

**If browser doesn't work:**
- Server not running
- Wrong IP address
- Firewall blocking
- Different Wi-Fi networks

---

## Step 3: Rebuild Frontend and App 🔨

**The app might be using old cached code!**

### A. Rebuild Frontend:

```bash
cd frontend
npm run build
npx cap sync
```

**Wait for:** `✓ built in X.XXs`

### B. Rebuild in Android Studio:

1. **Build → Clean Project** (wait for success)
2. **Build → Make Project** (wait for success)
3. **Uninstall old app** from phone
4. **Click Run button** ▶️ (install fresh app)

---

## Step 4: Check Android Studio Logcat 🔍

**See what error the app is actually getting:**

1. **In Android Studio**, click **"Logcat"** tab (bottom)
2. **Filter by:** Your app name or "Error"
3. **Try logging in** from phone
4. **Look for errors** in Logcat

**Common errors you might see:**
- `Network request failed` → Server not running or wrong URL
- `Connection refused` → Server not accessible
- `CORS error` → Already fixed, but check server logs
- `404 Not Found` → Wrong API endpoint

**Share the error message** you see in Logcat!

---

## Step 5: Check Backend Server Logs 📋

**When you try to login, check backend terminal:**

**You should see:**
```
[Request] POST /api/auth/login
```

**If you DON'T see this:**
- Request isn't reaching server
- App is using wrong URL
- Network issue

**If you DO see this but get error:**
- Check the error message in backend logs
- Share the error

---

## Step 6: Verify Network Connection 🌐

### Check IP Address:

**On your computer:**
```bash
ipconfig
```

**Look for:** `IPv4 Address` under `Wireless LAN adapter Wi-Fi`
- Should be: `10.10.201.60`
- **If different**, update all API URLs!

### Check Same Wi-Fi:

- ✅ Phone connected to same Wi-Fi as computer?
- ✅ Computer connected to Wi-Fi (not Ethernet)?

### Check Firewall:

**Windows Firewall might be blocking:**

1. **Search:** "Windows Defender Firewall"
2. **Advanced settings** → **Inbound Rules**
3. **New Rule** → **Port** → **TCP** → **5000**
4. **Allow connection** → **Finish**

---

## Step 7: Test Login Endpoint Directly 🧪

**Test if login endpoint works:**

**On your computer, open browser:**
- Go to: `http://localhost:5000/api/auth/login`
- Should see error (needs POST), but connection works

**On phone browser:**
- Go to: `http://10.10.201.60:5000/api/auth/login`
- Should see error (needs POST), but connection works

**If this doesn't work:**
- Server not running or not accessible

---

## Common Issues & Solutions:

### Issue 1: "Network request failed"

**Causes:**
- Server not running
- Wrong IP address
- Firewall blocking
- Different Wi-Fi networks

**Fix:**
1. Start backend server
2. Check IP address (`ipconfig`)
3. Allow firewall port 5000
4. Ensure same Wi-Fi

### Issue 2: "Connection refused"

**Causes:**
- Server not listening on `0.0.0.0`
- Wrong port
- Server crashed

**Fix:**
- Check `server.js` has: `app.listen(PORT, '0.0.0.0', ...)`
- Restart server

### Issue 3: "404 Not Found"

**Causes:**
- Wrong API endpoint
- Route not registered

**Fix:**
- Check backend logs show route registered
- Verify URL: `http://10.10.201.60:5000/api/auth/login`

### Issue 4: App still shows old error

**Causes:**
- App using cached build
- Didn't rebuild properly

**Fix:**
- Uninstall app completely
- Rebuild frontend
- Rebuild in Android Studio
- Install fresh app

---

## Quick Checklist:

Go through each step:

- [ ] **Step 1:** Backend server running? (`npm start` in backend folder)
- [ ] **Step 2:** API works in phone browser? (`http://10.10.201.60:5000/api`)
- [ ] **Step 3:** Frontend rebuilt? (`npm run build` + `npx cap sync`)
- [ ] **Step 3:** App rebuilt in Android Studio? (Clean → Make → Run)
- [ ] **Step 4:** Checked Logcat for errors?
- [ ] **Step 5:** Checked backend logs when logging in?
- [ ] **Step 6:** Same Wi-Fi network?
- [ ] **Step 6:** Firewall allows port 5000?
- [ ] **Step 7:** Login endpoint accessible?

---

## What to Share:

**If still not working, share:**

1. **Backend server status:**
   - Is it running?
   - What does it show when you start it?

2. **Phone browser test:**
   - Does `http://10.10.201.60:5000/api` work?

3. **Logcat error:**
   - What error shows in Android Studio Logcat?

4. **Backend logs:**
   - What shows in backend terminal when you try to login?

5. **Network:**
   - Phone and computer on same Wi-Fi?
   - IP address still `10.10.201.60`?

---

## Most Likely Issues:

1. **Backend server not running** ← Check this first!
2. **App using old cached build** ← Rebuild app
3. **Different Wi-Fi networks** ← Check network
4. **Firewall blocking** ← Allow port 5000

**Start with Step 1 - make sure backend is running!** 🚀

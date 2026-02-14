# How to Filter Logcat - Stop the Flood of Messages

## Problem: Too Many Logs Loading Continuously

Logcat shows **everything** from your phone - system logs, all apps, etc. That's why it's flooding!

---

## Quick Fix: Filter Logcat ✅

### Step 1: Filter by Your App

**In Logcat (bottom of Android Studio):**

1. **Find the filter/search box** (top of Logcat panel)
2. **Type your app package name:** `com.messproject.app`
3. **Or type:** `mess` or `Mess Management`
4. **Only your app's logs** will show!

### Step 2: Filter by Log Level

**In the dropdown next to filter box:**
- **Select "Error"** - Only shows errors (red)
- **Select "Warn"** - Shows warnings and errors
- **Select "Info"** - Shows info, warnings, errors
- **Select "Verbose"** - Shows everything (default - too much!)

**For debugging login:** Use **"Error"** or **"Warn"**

### Step 3: Filter by Tag (Optional)

**In filter box, you can use:**
- `package:com.messproject.app` - Only your app
- `tag:chromium` - WebView/network logs
- `tag:ReactNative` - If using React
- `level:error` - Only errors

**Try:** `package:com.messproject.app level:error`

---

## Step 4: Pause Logcat (Stop the Flood!)

**To pause the continuous scrolling:**
1. **Look for "Pause" or "Freeze" button** in Logcat toolbar
2. **Click it** - Logs will stop scrolling
3. **Scroll and read** what you need
4. **Click "Resume"** when done

**Or:** Clear logs and try login again:
1. **Click "Clear"** (trash icon) in Logcat
2. **Try logging in** from phone
3. **Watch new logs** only

---

## What Might Be "Loading Continuously"?

### Possibility 1: App Stuck in Loading
- Login button might be stuck
- **Check:** Does app show "Loading..." forever?
- **Fix:** Backend might not be responding

### Possibility 2: Repeated API Calls
- App might be retrying request in loop
- **Check:** Backend terminal - do you see repeated `POST /api/auth/login`?
- **Fix:** Server not responding, app keeps retrying

### Possibility 3: Too Many System Logs
- Android system logs everything
- **Fix:** Filter by your app (see above)

---

## Recommended Logcat Setup for Debugging:

1. **Clear** logs (trash icon)
2. **Filter:** `com.messproject.app` or `package:com.messproject.app`
3. **Level:** Error or Warn
4. **Click "Clear"** again
5. **Try login** from phone
6. **Watch** - Only relevant logs will appear!

---

## Quick Checklist:

- [ ] Filter by: `com.messproject.app`
- [ ] Log level: Error or Warn
- [ ] Click Clear (trash icon)
- [ ] Try login
- [ ] Read the errors that appear

---

## If App is Stuck Loading:

**Backend might not be running!**

1. **Check:** Is backend server running? (`npm start` in backend folder)
2. **Check:** Backend terminal - do you see request when you login?
3. **Check:** Phone and computer on same Wi-Fi?
4. **Check:** IP address correct? (10.10.201.60)

**Start backend if not running!**

---

Summary: **Filter by your app + use Error level + Clear logs** = See only what matters! 🎯

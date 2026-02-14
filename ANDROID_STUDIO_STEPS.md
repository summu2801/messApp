# Android Studio - Step by Step Guide

## How to Clean, Rebuild, and Run Your App

Follow these steps **exactly** in Android Studio:

---

## Step 1: Clean the Project

**What it does:** Removes old build files

**How to do it:**
1. **Look at the top menu bar** in Android Studio
2. Click **"Build"** (in the menu bar)
3. Click **"Clean Project"**
4. **Wait** - You'll see progress at the bottom. Wait until it says "BUILD SUCCESSFUL"

**What you'll see:**
- Bottom of screen shows: "Cleaning project..."
- Then: "BUILD SUCCESSFUL in X seconds"

---

## Step 2: Rebuild the Project

**What it does:** Builds everything fresh with new code

**How to do it:**
1. **Click "Build"** again (top menu bar)
2. Click **"Rebuild Project"**
3. **Wait** - This takes 1-2 minutes. You'll see progress at the bottom

**What you'll see:**
- Bottom shows: "Rebuilding..."
- Progress bar moving
- Finally: "BUILD SUCCESSFUL"

**If you see errors:**
- Don't worry! Just continue to next step
- Most errors won't stop the app from running

---

## Step 3: Connect Your Phone (If Not Already Connected)

**Check if phone is connected:**
1. **Look at the top toolbar** (where Run button is)
2. **Find the device dropdown** - It shows a phone icon
3. **Click the dropdown** - You should see your phone name

**If phone NOT showing:**
1. **Connect phone via USB** to computer
2. **On phone:** Allow USB debugging (if popup appears)
3. **In Android Studio:** Click the device dropdown again
4. **Your phone should appear** now

**If still not showing:**
- See `PHYSICAL_DEVICE_SETUP.md` for detailed USB debugging setup

---

## Step 4: Uninstall Old App (IMPORTANT!)

**Why:** Old app has cached old URLs. We need fresh install.

**Option A: Uninstall from Phone (Easier)**
1. **On your phone:** Find "Mess Management" app
2. **Long press** the app icon
3. **Drag to "Uninstall"** or tap "Uninstall"
4. **Confirm** uninstall

**Option B: Uninstall from Android Studio**
1. **In Android Studio:** Look at bottom toolbar
2. Click **"Terminal"** tab (at bottom)
3. **Type this command:**
   ```bash
   adb uninstall com.messproject.app
   ```
4. Press **Enter**
5. Should say "Success"

---

## Step 5: Run the App

**How to do it:**
1. **Look at top toolbar** - Find the **green play button** ▶️
2. **Click the green play button** (or press `Shift + F10`)
3. **Select your phone** from the device dropdown (if asked)
4. **Wait** - Android Studio will:
   - Build the app
   - Install on your phone
   - Launch the app

**What you'll see:**
- Bottom shows: "Building..."
- Then: "Installing APK..."
- Then: "Launching application..."
- **App opens on your phone!**

**If you see errors:**
- Check if phone is connected
- Check if USB debugging is enabled
- Try uninstalling old app first (Step 4)

---

## Step 6: Test the App

**On your phone:**
1. **App should open automatically**
2. **Try logging in** with your credentials
3. **Should work now!** ✅

---

## Visual Guide - Where to Find Things:

### Top Menu Bar:
```
File  Edit  View  Navigate  Code  Refactor  Build  Run  Tools  VCS  Window  Help
                                                      ↑
                                              Click "Build" here
```

### Build Menu:
```
Build
├── Make Project
├── Rebuild Project    ← Click this
├── Clean Project      ← Click this first
└── ...
```

### Run Button:
```
[Device Dropdown ▼]  [▶️ Run]  [🐛 Debug]  [⚙️ Configurations]
                      ↑
              Click this green button
```

### Device Dropdown:
```
[📱 Your Phone Name ▼]  ← Shows connected devices
```

---

## Quick Checklist:

- [ ] **Step 1:** Build → Clean Project ✅
- [ ] **Step 2:** Build → Rebuild Project ✅
- [ ] **Step 3:** Phone connected? ✅
- [ ] **Step 4:** Old app uninstalled? ✅
- [ ] **Step 5:** Click Run button ▶️ ✅
- [ ] **Step 6:** Test login ✅

---

## Common Questions:

### Q: Where is the "Build" menu?
**A:** Top menu bar, between "Code" and "Run"

### Q: I don't see my phone in device dropdown?
**A:** 
- Connect phone via USB
- Enable USB debugging (Settings → Developer Options)
- See `PHYSICAL_DEVICE_SETUP.md`

### Q: Build is taking too long?
**A:** Normal! First build takes 2-5 minutes. Be patient.

### Q: I see errors in build?
**A:** 
- Most warnings are OK
- If it says "BUILD SUCCESSFUL" at the end, you're good!
- Red errors might need fixing, but try running anyway

### Q: App installed but won't open?
**A:**
- Uninstall and reinstall
- Check backend server is running
- Check phone and computer on same Wi-Fi

### Q: Can't find "Clean Project"?
**A:**
- Make sure Android Studio is fully loaded
- Try: Build → Clean Project (should be there)
- Or: File → Invalidate Caches → Invalidate and Restart

---

## Alternative: Using Terminal (Advanced)

**If menu doesn't work, use terminal:**

1. **Click "Terminal" tab** at bottom of Android Studio
2. **Type these commands one by one:**

```bash
# Clean
./gradlew clean

# Build
./gradlew build

# Install on connected device
./gradlew installDebug
```

**On Windows, use:**
```bash
gradlew.bat clean
gradlew.bat build
gradlew.bat installDebug
```

---

## Still Stuck?

**Check these:**
1. ✅ Android Studio is fully opened and loaded?
2. ✅ Phone connected via USB?
3. ✅ USB debugging enabled?
4. ✅ Backend server running? (`npm start` in backend folder)

**Need more help?**
- See `PHYSICAL_DEVICE_SETUP.md` for phone setup
- See `FIX_APP_CONNECTION.md` for troubleshooting

---

## Summary - Just Do This:

1. **Build → Clean Project** (wait for success)
2. **Build → Rebuild Project** (wait for success)
3. **Uninstall old app** from phone
4. **Click green Run button** ▶️
5. **Test login** on phone

That's it! 🚀

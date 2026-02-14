# Quick Start Guide - Mobile App Conversion

## ✅ What Has Been Done

Your web application has been configured to work as a mobile app using Capacitor. All your frontend and backend code remains **exactly the same** - no changes were made to your existing code structure.

## 🚀 Quick Setup (3 Steps)

### Step 1: Install Dependencies

```bash
cd frontend
npm install
```

### Step 2: Build Your App

```bash
npm run build
```

### Step 3: Add Android Platform

**Skip `npx cap init`** - the config file is already created! Just add the Android platform:

```bash
# Add Android platform
npx cap add android

# Sync your build
npx cap sync
```

### Step 4: Open in Android Studio

```bash
npx cap open android
```

Then click "Run" in Android Studio to build and install on your device!

## ⚠️ Important: Backend URL Configuration

Since mobile apps can't use `localhost`, you need to update API URLs:

### Option 1: Use Environment Variable (Recommended)

1. Create `.env` file in `frontend` folder:
```bash
VITE_API_URL=http://YOUR_IP_ADDRESS:5000/api
```

2. Find your IP address:
   - Windows: `ipconfig` → Look for IPv4 Address
   - Mac/Linux: `ifconfig` → Look for inet address

3. Replace `YOUR_IP_ADDRESS` with your actual IP (e.g., `192.168.1.100`)

### Option 2: Update Hardcoded URLs

Update these files manually:
- `src/pages/Login.jsx` (line 63)
- `src/pages/student/StudentDashboard.jsx` (line 10)

Change `http://localhost:5000` to `http://YOUR_IP_ADDRESS:5000`

## 📱 Building APK for Presentation

1. Open Android Studio: `npx cap open android`
2. Build → Build Bundle(s) / APK(s) → Build APK(s)
3. APK location: `android/app/build/outputs/apk/debug/app-debug.apk`

## 📝 Full Documentation

See `MOBILE_APP_SETUP.md` for detailed instructions.

## ✨ Features

- ✅ All your existing features work
- ✅ Same UI/UX as web app
- ✅ Native mobile app experience
- ✅ QR code scanning works
- ✅ All dashboards functional
- ✅ No code changes needed

Good luck with your presentation! 🎉

# Mobile App Setup Guide

This guide will help you convert your web application into a mobile app using Capacitor.

## Prerequisites

1. **Node.js** (v18 or higher) - Already installed if you're running the web app
2. **Android Studio** (REQUIRED) - This includes everything you need:
   - Android SDK
   - Android Virtual Device (AVD) Manager (optional - for emulator)
   - Build tools
   - Java JDK (bundled with Android Studio)
3. **Physical Android Device** (OPTIONAL but recommended for presentation) - OR use AVD emulator

### What You Need to Install:

**✅ Android Studio** - Download from: https://developer.android.com/studio
- This is the main tool you need
- It includes the Android SDK automatically
- It includes AVD Manager (for creating virtual devices/emulators)
- It includes Java JDK automatically

**❓ Android Virtual Device (AVD)** - This comes WITH Android Studio
- You don't install it separately
- It's a tool inside Android Studio to create emulators
- **OR** you can use a physical Android phone via USB (recommended for presentation)

## Step 1: Install Dependencies

Navigate to the frontend directory and install all dependencies:

```bash
cd frontend
npm install
```

## Step 2: Build the Web App

First, build your React app for production:

```bash
npm run build
```

This will create a `dist` folder with the optimized production build.

## Step 3: Add Android Platform

**Note:** The Capacitor config file (`capacitor.config.js`) is already created, so you can skip `npx cap init` and go directly to adding the platform.

Add Android platform support:

```bash
npx cap add android
```

This will create an `android` folder in your frontend directory.

## Step 5: Sync Capacitor

After making changes to your web app, sync them with Capacitor:

```bash
npm run build
npx cap sync
```

## Step 6: Open in Android Studio

Open your project in Android Studio:

```bash
npx cap open android
```

Or manually:
- Open Android Studio
- Select "Open an Existing Project"
- Navigate to `frontend/android` folder

## Step 7: Configure Backend URL (Important!)

Since mobile apps can't use `localhost`, you need to update your backend URL:

### Option A: Use Your Computer's IP Address (For Development)

1. Find your computer's IP address:
   - Windows: Run `ipconfig` in Command Prompt
   - Mac/Linux: Run `ifconfig` in Terminal
   - Look for IPv4 address (e.g., `192.168.1.100`)

2. Update API URLs in your frontend code:
   - Replace `http://localhost:5000` with `http://YOUR_IP_ADDRESS:5000`
   - Files to update:
     - `src/pages/Login.jsx` (line 63)
     - `src/pages/student/StudentDashboard.jsx` (line 10)
     - `src/pages/Menu.jsx` (line 3)
     - Any other files with API calls

3. Make sure your backend server allows connections from your network:
   - Update your backend `.env` or server configuration
   - Ensure firewall allows port 5000

### Option B: Deploy Backend (For Production)

Deploy your backend to a cloud service (Heroku, AWS, etc.) and update all API URLs to point to your deployed backend.

## Step 8: Build and Run the App

### Option A: Using Physical Android Device (Recommended for Presentation)

1. **Enable USB Debugging on your Android phone:**
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times to enable Developer Options
   - Go back to Settings → Developer Options
   - Enable "USB Debugging"

2. **Connect your phone via USB** to your computer

3. **In Android Studio:**
   - Your device should appear in the device dropdown (top toolbar)
   - Click the "Run" button (green play icon) or press `Shift + F10`
   - The app will install and launch on your phone

### Option B: Using Android Virtual Device (AVD) Emulator

1. **Create an AVD in Android Studio:**
   - Click "More Actions" → "Virtual Device Manager" (or Tools → Device Manager)
   - Click "Create Device"
   - Select a device (e.g., Pixel 5)
   - Select a system image (e.g., Android 13)
   - Click "Finish"

2. **Start the emulator:**
   - Click the play button next to your created AVD
   - Wait for it to boot up

3. **Run your app:**
   - Click the "Run" button in Android Studio
   - The app will install and launch on the emulator

### Using Command Line:

```bash
npx cap run android
```

## Step 9: Generate APK (For Distribution)

To create an APK file for distribution:

1. In Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**
2. The APK will be generated in `android/app/build/outputs/apk/debug/`
3. For release APK: **Build → Generate Signed Bundle / APK**

## iOS Setup (macOS only)

If you want to build for iOS:

```bash
npx cap add ios
npm run build
npx cap sync
npx cap open ios
```

Then open the project in Xcode and build from there.

## Troubleshooting

### App can't connect to backend
- Make sure your phone/emulator and computer are on the same network
- Check that your backend server is running
- Verify the IP address is correct
- Check firewall settings

### Build errors
- Make sure you've run `npm install` and `npm run build`
- Try `npx cap sync` again
- Clean and rebuild in Android Studio

### QR Code Scanner not working
- Make sure you've granted camera permissions in the app
- Check AndroidManifest.xml for camera permissions

## Important Notes

- **Your frontend and backend code remain unchanged** - Capacitor just wraps your web app
- **All your existing features will work** in the mobile app
- **The UI will look the same** as your web app
- **You can still develop and test** using `npm run dev` for web

## Quick Commands Reference

```bash
# Build web app
npm run build

# Sync with Capacitor
npx cap sync

# Open Android Studio
npx cap open android

# Open iOS (macOS only)
npx cap open ios

# Run on device
npx cap run android
```

## For Your Presentation

1. Build the APK file
2. Install it on your Android device
3. Make sure backend is running (or deployed)
4. Demo all features of your app
5. Show that it's a native mobile app, not just a web view

Good luck with your minor project presentation! 🚀

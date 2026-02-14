# Android Studio Setup Guide

## Quick Answer: What Do You Need?

**✅ Install Android Studio** - This is the ONLY thing you need to install!

Android Studio includes:
- Android SDK (required)
- Java JDK (required)
- AVD Manager (for emulators - optional)
- Build tools (required)

**❌ You DON'T need to install AVD separately** - it comes with Android Studio!

## Installation Steps

### 1. Download Android Studio

Visit: https://developer.android.com/studio

- Click "Download Android Studio"
- File size: ~1 GB
- Choose the version for your OS (Windows/Mac/Linux)

### 2. Install Android Studio

**Windows:**
- Run the downloaded `.exe` file
- Follow the installation wizard
- It will install Android Studio + Android SDK automatically
- Choose "Standard" installation (recommended)

**Mac:**
- Open the downloaded `.dmg` file
- Drag Android Studio to Applications folder
- Run Android Studio from Applications

### 3. First Launch Setup

When you first open Android Studio:

1. **Welcome Screen:**
   - Click "More Actions" → "SDK Manager"
   - Make sure "Android SDK" is checked
   - Click "Apply" to install SDK components

2. **SDK Components:**
   - Android SDK Platform (latest version)
   - Android SDK Build-Tools
   - Android SDK Command-line Tools
   - Android Emulator (if you want to use emulator)

3. **Accept Licenses:**
   - Click "SDK Tools" tab
   - Check "Android SDK Build-Tools"
   - Check "Android Emulator" (optional)
   - Click "Apply" and accept all licenses

### 4. Verify Installation

Open Terminal/Command Prompt and run:
```bash
adb version
```

If you see a version number, Android Studio is installed correctly!

## Two Ways to Test Your App

### Option 1: Physical Android Device (Recommended for Presentation)

**Pros:**
- ✅ Real device performance
- ✅ Better for presentations
- ✅ No emulator lag
- ✅ Can show on actual phone

**Steps:**
1. Connect Android phone via USB
2. Enable USB Debugging (Settings → Developer Options)
3. Android Studio will detect your device
4. Click "Run" button

### Option 2: Android Virtual Device (AVD) Emulator

**Pros:**
- ✅ No physical device needed
- ✅ Can test different Android versions
- ✅ Good for development

**Cons:**
- ❌ Slower than real device
- ❌ Uses more RAM/CPU
- ❌ May lag during presentation

**Steps:**
1. In Android Studio: Tools → Device Manager
2. Click "Create Device"
3. Choose device (e.g., Pixel 5)
4. Download system image if needed
5. Click "Finish"
6. Click play button to start emulator

## For Your Presentation

**Recommended:** Use a physical Android device
- More professional
- Faster and smoother
- Easier to demonstrate
- No emulator setup needed

## System Requirements

**Minimum:**
- RAM: 8 GB (16 GB recommended)
- Disk Space: 4 GB for Android Studio + 2 GB for SDK
- OS: Windows 7/8/10/11, macOS 10.14+, or Linux

## Troubleshooting

### Android Studio won't open
- Make sure you have enough RAM (close other apps)
- Check if Java is installed (Android Studio includes it)

### Device not detected
- Enable USB Debugging on phone
- Install USB drivers (Windows)
- Try different USB cable/port

### Emulator is slow
- Increase RAM allocation in AVD settings
- Use a physical device instead
- Close other applications

## Quick Checklist

- [ ] Download Android Studio
- [ ] Install Android Studio
- [ ] Open Android Studio and complete setup wizard
- [ ] Install Android SDK (automatic with Standard install)
- [ ] (Optional) Create AVD emulator OR prepare physical device
- [ ] Ready to build your app!

## Next Steps

After installing Android Studio:
1. Go back to `MOBILE_APP_SETUP.md`
2. Follow Step 1-8 to build your app
3. Open project in Android Studio: `npx cap open android`
4. Run on device/emulator

That's it! You only need Android Studio - everything else comes with it! 🚀

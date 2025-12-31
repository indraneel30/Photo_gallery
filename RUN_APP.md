# How to Run the Gesture-Driven Photo Gallery App

## Quick Start Guide

### Prerequisites Check
- ✅ Node.js installed
- ✅ Dependencies installed (`npm install` - already done)
- ⚠️ Android SDK path needs to be configured
- ⚠️ Android device/emulator needs to be connected

---

## Step-by-Step Instructions

### Step 1: Configure Android SDK Path

**Find your Android SDK location:**
- Usually: `C:\Users\YourUsername\AppData\Local\Android\Sdk`
- Or check in Android Studio: File → Settings → Appearance & Behavior → System Settings → Android SDK

**Set it in PowerShell (current session):**
```powershell
$env:ANDROID_HOME = "C:\Users\YourUsername\AppData\Local\Android\Sdk"
$env:PATH += ";$env:ANDROID_HOME\platform-tools"
```

**Verify ADB works:**
```powershell
adb version
```

### Step 2: Connect Device or Start Emulator

**Option A: Physical Android Device**
1. Enable Developer Options on your Android device
2. Enable USB Debugging
3. Connect device via USB
4. Verify connection:
   ```powershell
   adb devices
   ```
   (Should show your device listed)

**Option B: Android Emulator**
1. Open Android Studio
2. Tools → Device Manager
3. Create Virtual Device (if needed) → Choose device → Download system image → Finish
4. Click Play button to start emulator
5. Wait for emulator to fully boot

### Step 3: Start Metro Bundler

**Open Terminal 1:**
```powershell
cd D:\Photo_gallery
npm start
```

Keep this terminal open! Metro bundler must be running.

### Step 4: Build and Run the App

**Open Terminal 2 (new terminal):**

**First, set Android SDK path (if not permanent):**
```powershell
$env:ANDROID_HOME = "C:\Users\YourUsername\AppData\Local\Android\Sdk"
$env:PATH += ";$env:ANDROID_HOME\platform-tools"
```

**Then run:**
```powershell
cd D:\Photo_gallery
npm run android
```

---

## Alternative: Use Android Studio

1. **Open Android Studio**
2. **File → Open** → Select `D:\Photo_gallery\android` folder
3. **Wait for Gradle Sync** to complete (may take a few minutes first time)
4. **Start Metro Bundler** in a terminal:
   ```powershell
   npm start
   ```
5. **In Android Studio:** Click the green Run button (or press Shift+F10)
6. **Select your device/emulator** when prompted

---

## Troubleshooting

### "adb not recognized"
- Set `ANDROID_HOME` environment variable
- Add `platform-tools` to PATH
- Restart terminal

### "No emulators found"
- Create emulator in Android Studio (Tools → Device Manager)
- OR connect physical device with USB debugging enabled

### "gradlew.bat not found"
- Open `android` folder in Android Studio to trigger Gradle sync
- This will download Gradle wrapper automatically

### Build fails
```powershell
cd android
.\gradlew clean
cd ..
npm run android
```

### Metro bundler issues
```powershell
npm start -- --reset-cache
```

---

## What to Expect

Once running, you should see:
- ✅ Metro bundler running (Terminal 1)
- ✅ App building and installing on device
- ✅ App launching with photo gallery
- ✅ 6 sample images from remote URLs
- ✅ Gesture controls working:
  - Pinch to zoom
  - Pan when zoomed
  - Swipe left/right to navigate

---

## Quick Commands Reference

```powershell
# Set Android SDK (run each time if not permanent)
$env:ANDROID_HOME = "C:\Users\YourUsername\AppData\Android\Sdk"
$env:PATH += ";$env:ANDROID_HOME\platform-tools"

# Start Metro (Terminal 1)
npm start

# Run app (Terminal 2)
npm run android

# Check connected devices
adb devices

# Clean build
cd android; .\gradlew clean; cd ..
```

---

## Next Steps After Running

- Test gestures: pinch, pan, swipe
- Add your own images: Edit `src/data/exampleImages.js`
- Customize: Modify components in `src/components/` and `src/screens/`








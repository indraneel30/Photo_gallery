# Complete Step-by-Step Guide to Run the App

## All commands run in the SAME PowerShell terminal

---

## STEP 1: Navigate to Project Directory

```powershell
cd D:\Photo_gallery
```

---

## STEP 2: Clean Old Dependencies (if needed)

```powershell
# Remove old node_modules and lock file
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue
Write-Host "Old dependencies removed" -ForegroundColor Green
```

---

## STEP 3: Install Dependencies

```powershell
npm install
```

**Wait for this to complete** (may take 2-3 minutes)

---

## STEP 4: Set Environment Variables

```powershell
# Set Android SDK path
$env:ANDROID_HOME = "E:\android_sdk"

# Add platform-tools to PATH
$env:PATH += ";$env:ANDROID_HOME\platform-tools"

# Set Gradle cache location
$env:GRADLE_USER_HOME = "D:\gradle_cache"

Write-Host "Environment variables set" -ForegroundColor Green
```

---

## STEP 5: Verify Device Connection

```powershell
adb devices
```

**Expected output:** You should see your device listed (e.g., `5e4e35fc device`)

**If no device shown:**
- Make sure USB debugging is enabled on your phone
- Check USB cable connection
- Try `adb kill-server` then `adb devices` again

---

## STEP 6: Clean Android Build

```powershell
cd android
.\gradlew.bat clean
cd ..
Write-Host "Android build cleaned" -ForegroundColor Green
```

**Wait for this to complete** (may take 1-2 minutes)

---

## STEP 7: Start Metro Bundler (Keep Terminal Open)

```powershell
npm start
```

**Keep this terminal window open!** Metro bundler needs to keep running.

**You should see:**
```
Metro waiting on exp://...
```

---

## STEP 8: Open NEW Terminal Window

**Open a NEW PowerShell window** (keep the Metro terminal running)

In the NEW terminal, run:

```powershell
# Navigate to project
cd D:\Photo_gallery

# Set environment variables again (each terminal needs them)
$env:ANDROID_HOME = "E:\android_sdk"
$env:PATH += ";$env:ANDROID_HOME\platform-tools"
$env:GRADLE_USER_HOME = "D:\gradle_cache"

# Build and run the app
npm run android
```

---

## What Happens Next

1. **First build takes 3-5 minutes** - Gradle downloads dependencies
2. **App builds** - You'll see build progress
3. **App installs** - Automatically installs on your connected device
4. **App launches** - The Gesture-Driven Photo Gallery opens on your phone!

---

## Troubleshooting

### If you see "device not found":
```powershell
adb kill-server
adb devices
```

### If you see "lock file" error:
```powershell
cd android
.\gradlew.bat --stop
cd ..
```

### If you see "disk space" error:
Make sure `$env:GRADLE_USER_HOME = "D:\gradle_cache"` is set

### If Metro bundler shows errors:
Press `r` in the Metro terminal to reload, or `Ctrl+C` to stop and restart with `npm start`

---

## Quick Reference (All in One)

**Terminal 1 (Metro):**
```powershell
cd D:\Photo_gallery
npm start
```

**Terminal 2 (Build & Run):**
```powershell
cd D:\Photo_gallery
$env:ANDROID_HOME = "E:\android_sdk"
$env:PATH += ";$env:ANDROID_HOME\platform-tools"
$env:GRADLE_USER_HOME = "D:\gradle_cache"
npm run android
```

---

## Success Indicators

✅ Metro bundler shows "Metro waiting on..."
✅ Build completes without errors
✅ App installs on device
✅ App opens automatically on your phone
✅ You see 6 sample images in the gallery
✅ Gestures work (pinch to zoom, pan, swipe)

---

**That's it! Follow these steps in order and your app will run!**



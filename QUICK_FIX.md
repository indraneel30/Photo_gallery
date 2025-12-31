# Quick Fix Guide - React Native Android Setup

## Issues Fixed
✅ Created `gradlew.bat` (Gradle wrapper for Windows)
✅ Downloaded `gradle-wrapper.jar`

## Remaining Setup Steps

### 1. Set Android SDK Path (REQUIRED)

**Option A: Run the setup script (Easiest)**
```powershell
.\setup-android.ps1
```

**Option B: Manual Setup**

Find your Android SDK path (usually in one of these locations):
- `C:\Users\YourUsername\AppData\Local\Android\Sdk`
- `C:\Android\Sdk`

Then set it in PowerShell:
```powershell
$env:ANDROID_HOME = "C:\Users\YourUsername\AppData\Android\Sdk"
$env:PATH += ";$env:ANDROID_HOME\platform-tools"
```

**Verify it works:**
```powershell
adb version
```

### 2. Set Up Android Emulator (OR Connect Physical Device)

**Option A: Use Android Studio**
1. Open Android Studio
2. Tools → Device Manager
3. Create Virtual Device → Choose a device → Download a system image → Finish
4. Start the emulator

**Option B: Connect Physical Device**
1. Enable Developer Options on your Android device
2. Enable USB Debugging
3. Connect via USB
4. Verify: `adb devices` (should show your device)

### 3. Run the App

**Step 1: Start Metro (in one terminal)**
```powershell
npm start
```

**Step 2: Build and Run (in another terminal)**
```powershell
npm run android
```

**OR use Android Studio:**
1. Open `android` folder in Android Studio
2. Wait for Gradle sync
3. Click Run button (green play icon)

## If You Still Get Errors

### "adb not recognized"
- Make sure you ran `.\setup-android.ps1` or set `ANDROID_HOME` manually
- Restart your terminal after setting environment variables

### "No emulators found"
- Create an emulator in Android Studio (Tools → Device Manager)
- OR connect a physical Android device with USB debugging enabled

### "gradlew.bat not found"
- The file should now exist at `android\gradlew.bat`
- If missing, try: `cd android; npx @react-native-community/cli init --skip-install`

### Build Fails
```powershell
cd android
.\gradlew clean
cd ..
npm run android
```

## Permanent Environment Variables (Optional)

To make Android SDK path permanent:

1. Press `Win + X` → System → Advanced system settings
2. Environment Variables
3. Under "User variables", click "New"
4. Variable name: `ANDROID_HOME`
5. Variable value: Your SDK path (e.g., `C:\Users\YourUsername\AppData\Local\Android\Sdk`)
6. Edit "Path" variable, add: `%ANDROID_HOME%\platform-tools`
7. Click OK and restart terminal











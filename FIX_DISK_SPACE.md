# Fix "Not Enough Space on Disk" Error

## Problem
Gradle is trying to write to `C:\Users\HP\.gradle` but your C: drive is full.

## Solution Options

### Option 1: Free Up Disk Space (Quick Fix)
1. **Delete Gradle cache** (safe to delete, will re-download):
   ```powershell
   Remove-Item -Recurse -Force "$env:USERPROFILE\.gradle\caches" -ErrorAction SilentlyContinue
   Remove-Item -Recurse -Force "$env:USERPROFILE\.gradle\daemon" -ErrorAction SilentlyContinue
   Remove-Item -Recurse -Force "$env:USERPROFILE\.gradle\.tmp" -ErrorAction SilentlyContinue
   ```

2. **Clean Android build cache**:
   ```powershell
   cd D:\Photo_gallery\android
   .\gradlew clean --no-daemon
   Remove-Item -Recurse -Force "build" -ErrorAction SilentlyContinue
   Remove-Item -Recurse -Force "app\build" -ErrorAction SilentlyContinue
   ```

3. **Free up Windows temp files**:
   - Press `Win + R`, type `cleanmgr`, press Enter
   - Select C: drive
   - Check "Temporary files", "Recycle Bin", "Downloads"
   - Click OK to clean

### Option 2: Move Gradle Cache to D: Drive (Better Solution)
Set environment variable to use D: drive for Gradle cache:

```powershell
# Set for current session
$env:GRADLE_USER_HOME = "D:\gradle_cache"

# Or set permanently (run as Administrator):
[System.Environment]::SetEnvironmentVariable("GRADLE_USER_HOME", "D:\gradle_cache", "User")
```

Then restart terminal and try again.

### Option 3: Configure Gradle to Use D: Drive
Add to `android/gradle.properties`:
```
org.gradle.caching=true
org.gradle.parallel=true
```

And set GRADLE_USER_HOME environment variable to D: drive.

## Quick Fix Commands

Run these in PowerShell:

```powershell
# 1. Clean Gradle cache
Remove-Item -Recurse -Force "$env:USERPROFILE\.gradle\caches" -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force "$env:USERPROFILE\.gradle\.tmp" -ErrorAction SilentlyContinue

# 2. Move Gradle to D: drive (for this session)
$env:GRADLE_USER_HOME = "D:\gradle_cache"
New-Item -ItemType Directory -Force -Path "D:\gradle_cache" | Out-Null

# 3. Clean Android build
cd D:\Photo_gallery\android
.\gradlew clean --no-daemon
cd ..

# 4. Try building again
$env:ANDROID_HOME = "E:\android_sdk"
$env:PATH += ";$env:ANDROID_HOME\platform-tools"
npm run android
```



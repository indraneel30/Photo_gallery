# Fix Disk Space Issue - Move Gradle Cache to D: Drive
# Run this script to fix "not enough space on disk" error

Write-Host "=== Fixing Disk Space Issue ===" -ForegroundColor Cyan
Write-Host ""

# Step 1: Clean old Gradle cache from C: drive
Write-Host "Step 1: Cleaning old Gradle cache from C: drive..." -ForegroundColor Yellow
$gradleCache = "$env:USERPROFILE\.gradle"
if (Test-Path "$gradleCache\caches") {
    Write-Host "  Removing Gradle caches..." -ForegroundColor Gray
    Remove-Item -Recurse -Force "$gradleCache\caches" -ErrorAction SilentlyContinue
}
if (Test-Path "$gradleCache\.tmp") {
    Write-Host "  Removing Gradle temp files..." -ForegroundColor Gray
    Remove-Item -Recurse -Force "$gradleCache\.tmp" -ErrorAction SilentlyContinue
}
Write-Host "  ✓ Cleaned C: drive Gradle cache" -ForegroundColor Green
Write-Host ""

# Step 2: Set GRADLE_USER_HOME to D: drive
Write-Host "Step 2: Moving Gradle cache to D: drive..." -ForegroundColor Yellow
$newGradleHome = "D:\gradle_cache"
New-Item -ItemType Directory -Force -Path $newGradleHome | Out-Null
$env:GRADLE_USER_HOME = $newGradleHome
Write-Host "  ✓ Gradle cache will now use: $newGradleHome" -ForegroundColor Green
Write-Host ""

# Step 3: Clean Android build directories
Write-Host "Step 3: Cleaning Android build directories..." -ForegroundColor Yellow
if (Test-Path "android\build") {
    Remove-Item -Recurse -Force "android\build" -ErrorAction SilentlyContinue
}
if (Test-Path "android\app\build") {
    Remove-Item -Recurse -Force "android\app\build" -ErrorAction SilentlyContinue
}
Write-Host "  ✓ Cleaned Android build directories" -ForegroundColor Green
Write-Host ""

# Step 4: Stop any running Gradle daemons
Write-Host "Step 4: Stopping Gradle daemons..." -ForegroundColor Yellow
cd android
.\gradlew --stop 2>$null
cd ..
Write-Host "  ✓ Stopped Gradle daemons" -ForegroundColor Green
Write-Host ""

Write-Host "=== Fix Complete ===" -ForegroundColor Green
Write-Host ""
Write-Host "IMPORTANT: Keep this PowerShell window open!" -ForegroundColor Yellow
Write-Host "The GRADLE_USER_HOME is set for this session only." -ForegroundColor Yellow
Write-Host ""
Write-Host "Now run these commands in THIS SAME terminal:" -ForegroundColor Cyan
Write-Host "  `$env:ANDROID_HOME = 'E:\android_sdk'" -ForegroundColor White
Write-Host "  `$env:PATH += ';`$env:ANDROID_HOME\platform-tools'" -ForegroundColor White
Write-Host "  npm run android" -ForegroundColor White
Write-Host ""
Write-Host "Or to make it permanent, run this as Administrator:" -ForegroundColor Yellow
Write-Host "  [System.Environment]::SetEnvironmentVariable('GRADLE_USER_HOME', 'D:\gradle_cache', 'User')" -ForegroundColor White
Write-Host ""



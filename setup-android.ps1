# Android Setup Script for Windows
# This script helps configure Android SDK path for React Native development

Write-Host "=== Android SDK Setup for React Native ===" -ForegroundColor Cyan
Write-Host ""

# Check if Android SDK exists in common locations
$commonPaths = @(
    "$env:LOCALAPPDATA\Android\Sdk",
    "$env:USERPROFILE\AppData\Local\Android\Sdk",
    "C:\Android\Sdk",
    "$env:ANDROID_HOME"
)

$sdkPath = $null
foreach ($path in $commonPaths) {
    if ($path -and (Test-Path $path)) {
        $platformTools = Join-Path $path "platform-tools"
        if (Test-Path $platformTools) {
            $sdkPath = $path
            Write-Host "✓ Found Android SDK at: $sdkPath" -ForegroundColor Green
            break
        }
    }
}

if (-not $sdkPath) {
    Write-Host "✗ Android SDK not found in common locations." -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Android Studio and Android SDK, then:" -ForegroundColor Yellow
    Write-Host "1. Open Android Studio" -ForegroundColor Yellow
    Write-Host "2. Go to File > Settings > Appearance & Behavior > System Settings > Android SDK" -ForegroundColor Yellow
    Write-Host "3. Note the 'Android SDK Location' path" -ForegroundColor Yellow
    Write-Host "4. Set it manually using:" -ForegroundColor Yellow
    Write-Host "   `$env:ANDROID_HOME = 'YOUR_SDK_PATH'" -ForegroundColor Cyan
    Write-Host ""
    exit 1
}

# Set environment variables for current session
$env:ANDROID_HOME = $sdkPath
$env:ANDROID_SDK_ROOT = $sdkPath
$platformTools = Join-Path $sdkPath "platform-tools"
$tools = Join-Path $sdkPath "tools"

if ($env:PATH -notlike "*$platformTools*") {
    $env:PATH += ";$platformTools"
}

if ($env:PATH -notlike "*$tools*") {
    $env:PATH += ";$tools"
}

Write-Host "✓ Set ANDROID_HOME to: $sdkPath" -ForegroundColor Green
Write-Host "✓ Added platform-tools to PATH" -ForegroundColor Green
Write-Host ""

# Verify adb
try {
    $adbVersion = & adb version 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ ADB is working:" -ForegroundColor Green
        Write-Host $adbVersion
    } else {
        Write-Host "✗ ADB not working properly" -ForegroundColor Red
    }
} catch {
    Write-Host "✗ ADB not found. Please check your Android SDK installation." -ForegroundColor Red
}

Write-Host ""
Write-Host "=== Setup Complete ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Note: These environment variables are set for this PowerShell session only." -ForegroundColor Yellow
Write-Host "To make them permanent, add to System Environment Variables:" -ForegroundColor Yellow
Write-Host "  ANDROID_HOME = $sdkPath" -ForegroundColor Cyan
Write-Host "  Add to PATH: $platformTools" -ForegroundColor Cyan
Write-Host ""
Write-Host "Or run this script each time before building:" -ForegroundColor Yellow
Write-Host "  .\setup-android.ps1" -ForegroundColor Cyan
Write-Host ""











# Quick Setup Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js (v16 or higher) installed
- ✅ React Native CLI installed globally: `npm install -g react-native-cli`
- ✅ Android Studio with Android SDK 33
- ✅ Java JDK 11 or higher
- ✅ Android device or emulator

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Android Setup

#### Configure Android Environment

Set up your Android environment variables (add to your shell profile):

**Windows (PowerShell):**
```powershell
$env:ANDROID_HOME = "C:\Users\YourUsername\AppData\Local\Android\Sdk"
$env:PATH += ";$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\tools"
```

**macOS/Linux:**
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/tools
```

#### Verify Android Setup

```bash
adb version
```

### 3. Start Metro Bundler

In the project root:

```bash
npm start
```

Keep this terminal open.

### 4. Run on Android

In a new terminal:

```bash
npm run android
```

Or use Android Studio:
1. Open the `android` folder in Android Studio
2. Wait for Gradle sync
3. Click the Run button (green play icon)

## Troubleshooting

### Metro Bundler Issues

```bash
npm start -- --reset-cache
```

### Android Build Issues

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Gesture Handler Not Working

1. Ensure `react-native-gesture-handler` is properly installed
2. Check that `babel.config.js` includes the reanimated plugin
3. Restart Metro bundler with cache reset

### Permission Issues (Local Images)

For Android 13+:
- The app requests `READ_MEDIA_IMAGES` permission automatically
- Grant permission when prompted

For Android < 13:
- The app requests `READ_EXTERNAL_STORAGE` permission
- Grant permission in device settings if needed

## Testing the App

1. The app loads with sample remote images by default
2. Test gestures:
   - **Pinch**: Zoom in/out on an image
   - **Pan**: Drag when zoomed in
   - **Swipe**: Swipe left/right to navigate (when not zoomed)

## Adding Your Own Images

Edit `src/data/exampleImages.js`:

```javascript
{
  id: 'unique-id',
  uri: 'https://your-image-url.com/image.jpg',  // Remote
  // OR
  uri: '/storage/emulated/0/DCIM/Camera/photo.jpg',  // Local
  title: 'Your Image Title',
  source: 'remote' // or 'local'
}
```

## Project Structure Overview

```
Photo_gallery/
├── App.js                    # Root component with GestureHandlerRootView
├── src/
│   ├── components/
│   │   └── ZoomableImage.js  # Gesture-driven image component
│   ├── screens/
│   │   └── GalleryScreen.js  # Main gallery with FlatList
│   ├── utils/
│   │   └── imageLoader.js    # Image loading utilities
│   └── data/
│       └── exampleImages.js  # Image data source
└── android/                   # Android native code
```

## Next Steps

- Customize image sources in `exampleImages.js`
- Adjust gesture thresholds in `ZoomableImage.js` constants
- Modify animations in `ZoomableImage.js` and `GalleryScreen.js`
- Add more features like image caching, filters, etc.











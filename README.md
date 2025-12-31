<<<<<<< HEAD
# Gesture-Driven Photo Gallery

A production-ready React Native photo gallery application with smooth gesture-driven interactions including pinch-to-zoom, pan, and swipe navigation.

## Features

- **Pinch-to-Zoom**: Smooth zoom with scale limits (1x to 4x)
- **Pan Gesture**: Drag images when zoomed in
- **Swipe Navigation**: Navigate between images with left/right swipes
- **Dual Image Sources**: Load images from both remote URLs and local device storage
- **Smooth Animations**: Powered by react-native-reanimated for 60fps animations
- **Gesture Coordination**: Intelligent gesture handling to prevent conflicts
- **Loading States**: Graceful handling of image loading and errors

## Tech Stack

- **React Native** (CLI) - 0.72.6
- **react-native-reanimated** (v3.5.4) - For smooth animations
- **react-native-gesture-handler** (v2.13.4) - For gesture recognition
- **react-native-fs** (v2.20.0) - For local file system access

## Prerequisites

- Node.js (>=16)
- React Native CLI
- Android Studio with Android SDK
- Java Development Kit (JDK) 11 or higher

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd Photo_gallery
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install pods (if on macOS/iOS):**
   ```bash
   cd ios && pod install && cd ..
   ```

## Android Setup

1. **Configure Android SDK:**
   - Open Android Studio
   - Go to SDK Manager and ensure Android SDK 33 is installed
   - Set `ANDROID_HOME` environment variable

2. **Start Metro bundler:**
   ```bash
   npm start
   ```

3. **Run on Android:**
   ```bash
   npm run android
   ```

   Or use Android Studio:
   - Open `android` folder in Android Studio
   - Wait for Gradle sync to complete
   - Click Run button

## Project Structure

```
Photo_gallery/
├── App.js                      # Main app entry point
├── index.js                    # React Native entry point
├── src/
│   ├── components/
│   │   └── ZoomableImage.js   # Image component with gesture support
│   ├── screens/
│   │   └── GalleryScreen.js   # Main gallery screen
│   ├── utils/
│   │   └── imageLoader.js     # Image loading utilities
│   └── data/
│       └── exampleImages.js   # Sample image data
├── android/                    # Android native code
└── package.json
```

## Usage

### Adding Images

Edit `src/data/exampleImages.js` to add your images:

```javascript
export const exampleImages = [
  {
    id: '1',
    uri: 'https://example.com/image.jpg',  // Remote URL
    title: 'Image Title',
    source: 'remote',
  },
  {
    id: '2',
    uri: '/storage/emulated/0/DCIM/Camera/photo.jpg',  // Local path
    title: 'Local Image',
    source: 'local',
  },
];
```

### Gesture Controls

- **Pinch**: Zoom in/out (1x to 4x scale)
- **Pan**: Drag image when zoomed in
- **Swipe Left**: Navigate to next image
- **Swipe Right**: Navigate to previous image

### Permissions

For local image access on Android, ensure the app has storage permissions. The app requests:
- `READ_EXTERNAL_STORAGE` (Android < 13)
- `READ_MEDIA_IMAGES` (Android 13+)

## Architecture

### Component Hierarchy

```
App
└── GalleryScreen
    └── FlatList
        └── ZoomableImage (per image)
            └── Gesture Handlers
```

### Gesture Logic

1. **Pinch Gesture**: Updates `scale` shared value (1-4x)
2. **Pan Gesture**: Updates `translateX/Y` shared values (only when zoomed)
3. **Swipe Gesture**: Detects horizontal swipes (only when not zoomed)
4. **Gesture Coordination**: Uses `Gesture.Race` and `Gesture.Simultaneous` to prevent conflicts

### Animation System

- Uses `react-native-reanimated` shared values for gesture-driven animations
- Spring animations for natural zoom reset
- Timing animations for fade transitions
- All animations run on the UI thread for 60fps performance

## Performance Optimizations

- FlatList with `getItemLayout` for efficient scrolling
- Shared values for gesture-driven animations (no re-renders)
- Conditional gesture enabling to prevent unnecessary calculations
- Image loading states to prevent UI blocking

## Troubleshooting

### Metro bundler issues
```bash
npm start -- --reset-cache
```

### Android build issues
```bash
cd android && ./gradlew clean && cd ..
```

### Gesture not working
- Ensure `react-native-gesture-handler` is properly linked
- Check that `react-native-reanimated` plugin is in `babel.config.js`
- Verify MainActivity extends ReactActivity

## License

This project is created for portfolio and technical evaluation purposes.

## Notes

- The app is optimized for Android but can be extended to iOS
- Remote images use standard Image component
- Local images require proper file paths and permissions
- Gesture thresholds can be adjusted in `ZoomableImage.js` constants










=======
# Photo_gallery
Gesture driven photo gallery
>>>>>>> ecb4e06e9c4b1e2f295c6c34c49ee87970b8aa8a

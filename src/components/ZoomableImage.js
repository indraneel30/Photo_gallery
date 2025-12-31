/**
 * ZoomableImage Component
 * 
 * A gesture-driven image component that supports:
 * - Pinch-to-zoom with scale limits
 * - Pan gesture when image is zoomed
 * - Smooth animations using react-native-reanimated
 * 
 * Gesture Logic:
 * - Pinch gesture updates the scale shared value
 * - Pan gesture updates translation shared values (only active when zoomed)
 * - When scale is reset to 1, translation is also reset
 * - Gestures are coordinated to prevent conflicts
 */

import React, {useCallback, useState} from 'react';
import {Image, StyleSheet, View, ActivityIndicator} from 'react-native';
import {
  Gesture,
  GestureDetector,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import {getImageUri, isRemoteUrl} from '../utils/imageLoader';

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const SCALE_THRESHOLD = 1.1; // Threshold to enable pan gesture

/**
 * ZoomableImage Component
 * @param {Object} props
 * @param {string} props.uri - Image URI (local or remote)
 * @param {Function} props.onSwipeLeft - Callback when swiped left
 * @param {Function} props.onSwipeRight - Callback when swiped right
 * @param {boolean} props.enableSwipe - Whether swipe navigation is enabled
 */
const ZoomableImage = ({uri, onSwipeLeft, onSwipeRight, enableSwipe = true}) => {
  // Shared values for gesture-driven animations
  // These values are updated by gestures and drive the animations
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  
  // Regular state for image loading (not used in worklets)
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Focal point for pinch gesture (where the user is pinching)
  const focalX = useSharedValue(0);
  const focalY = useSharedValue(0);

  // Previous values to calculate deltas
  const savedScale = useSharedValue(1);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  /**
   * Reset zoom and pan to initial state
   * Uses spring animation for natural feel
   */
  const resetTransform = useCallback(() => {
    'worklet';
    scale.value = withSpring(1, {
      damping: 20,
      stiffness: 90,
    });
    translateX.value = withSpring(0, {
      damping: 20,
      stiffness: 90,
    });
    translateY.value = withSpring(0, {
      damping: 20,
      stiffness: 90,
    });
  }, []);

  /**
   * Pinch Gesture Handler
   * 
   * Handles pinch-to-zoom functionality:
   * - Calculates scale based on pinch distance
   * - Clamps scale between MIN_SCALE and MAX_SCALE
   * - Updates focal point for natural zoom behavior
   * - Saves scale when gesture ends for next gesture
   */
  const pinchGesture = Gesture.Pinch()
    .onStart((event) => {
      // Save current values when gesture starts
      savedScale.value = scale.value;
      focalX.value = event.focalX;
      focalY.value = event.focalY;
    })
    .onUpdate((event) => {
      // Calculate new scale by multiplying saved scale with gesture scale
      const newScale = savedScale.value * event.scale;
      
      // Clamp scale between MIN_SCALE and MAX_SCALE
      scale.value = Math.max(MIN_SCALE, Math.min(MAX_SCALE, newScale));
    })
    .onEnd(() => {
      // If scale is very close to 1, snap back to 1 and reset translation
      if (scale.value < 1.05) {
        resetTransform();
      } else {
        // Save the final scale for next gesture
        savedScale.value = scale.value;
      }
    });

  /**
   * Pan Gesture Handler
   * 
   * Handles pan/drag functionality when image is zoomed:
   * - Only active when scale > SCALE_THRESHOLD
   * - Updates translation based on pan delta
   * - Prevents panning beyond image bounds (simplified)
   * - Disabled when scale is at minimum to allow swipe navigation
   */
  const panGesture = Gesture.Pan()
    .onStart(() => {
      // Only proceed if image is zoomed
      if (scale.value > SCALE_THRESHOLD) {
        // Save current translation values
        savedTranslateX.value = translateX.value;
        savedTranslateY.value = translateY.value;
      }
    })
    .onUpdate((event) => {
      // Only allow panning when image is zoomed
      if (scale.value > SCALE_THRESHOLD) {
        // Update translation with pan delta
        translateX.value = savedTranslateX.value + event.translationX;
        translateY.value = savedTranslateY.value + event.translationY;
      }
    })
    .onEnd(() => {
      // Save final translation values
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    });

  /**
   * Swipe Gesture Handler
   * 
   * Handles horizontal swipe for navigation:
   * - Only active when image is not zoomed (scale <= SCALE_THRESHOLD)
   * - Detects left/right swipes
   * - Calls appropriate callbacks for navigation
   * - Disabled when image is zoomed to prevent conflicts
   * 
   * Uses activeOffsetX to prioritize horizontal swipes
   */
  const swipeGesture = Gesture.Pan()
    .activeOffsetX([-10, 10]) // Only activate on horizontal movement
    .onEnd((event) => {
      // Only process swipe if image is not zoomed and swipe is enabled
      if (scale.value <= SCALE_THRESHOLD && enableSwipe) {
        const {translationX, velocityX} = event;
        
        // Threshold for swipe detection (minimum distance or velocity)
        const swipeThreshold = 50;
        const velocityThreshold = 500;

        // Detect left swipe (swipe right to go to previous image)
        if (translationX > swipeThreshold || velocityX > velocityThreshold) {
          if (onSwipeRight) {
            runOnJS(onSwipeRight)();
          }
        }
        // Detect right swipe (swipe left to go to next image)
        else if (translationX < -swipeThreshold || velocityX < -velocityThreshold) {
          if (onSwipeLeft) {
            runOnJS(onSwipeLeft)();
          }
        }
      }
    });

  /**
   * Simultaneous Gesture Handler
   * 
   * Combines pinch and pan gestures to work together:
   * - Pinch and pan can work simultaneously
   * - Swipe is excluded to prevent conflicts
   */
  const composedGesture = Gesture.Simultaneous(
    pinchGesture,
    panGesture
  );

  // Race gesture: swipe competes with composed gesture
  // The first gesture to activate wins
  const finalGesture = Gesture.Race(composedGesture, swipeGesture);

  /**
   * Animated style for the image container
   * 
   * Applies transform based on shared values:
   * - scale: zoom level
   * - translateX/Y: pan offset
   * 
   * These values are updated by gestures and animated by Reanimated
   */
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {translateX: translateX.value},
        {translateY: translateY.value},
        {scale: scale.value},
      ],
    };
  });

  /**
   * Handle image load success
   */
  const handleLoad = useCallback(() => {
    setImageLoaded(true);
    setImageError(false);
  }, []);

  /**
   * Handle image load error
   */
  const handleError = useCallback(() => {
    setImageLoaded(false);
    setImageError(true);
  }, []);

  // Get the appropriate image source
  const imageSource = isRemoteUrl(uri)
    ? {uri}
    : {uri: `file://${uri}`};

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <GestureDetector gesture={finalGesture}>
          <Animated.View style={[styles.imageWrapper, animatedStyle]}>
            <Image
              source={imageSource}
              style={styles.image}
              resizeMode="contain"
              onLoad={handleLoad}
              onError={handleError}
            />
            {!imageLoaded && !imageError && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#fff" />
              </View>
            )}
            {imageError && (
              <View style={styles.errorContainer}>
                <ActivityIndicator size="large" color="#ff0000" />
              </View>
            )}
          </Animated.View>
        </GestureDetector>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageWrapper: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ZoomableImage;


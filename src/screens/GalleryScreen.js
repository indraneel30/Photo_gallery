/**
 * GalleryScreen Component
 * 
 * Main screen component that displays the photo gallery with:
 * - Full-screen image viewer
 * - Swipe navigation between images
 * - Smooth transitions using Reanimated
 * - Image index indicator
 * 
 * Architecture:
 * - Uses FlatList for efficient image rendering
 * - Each image is wrapped in ZoomableImage component
 * - Handles navigation and state management
 */

import React, {useState, useRef, useCallback} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Dimensions,
  Text,
  TouchableOpacity,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import ZoomableImage from '../components/ZoomableImage';
import {exampleImages} from '../data/exampleImages';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

/**
 * GalleryScreen Component
 * 
 * Manages the gallery state and navigation:
 * - currentIndex: Tracks which image is currently displayed
 * - flatListRef: Reference to FlatList for programmatic scrolling
 * - opacity: Shared value for fade transitions
 */
const GalleryScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  const opacity = useSharedValue(1);

  /**
   * Handle swipe to next image (left swipe)
   * 
   * Animation Logic:
   * - Fade out current image
   * - Scroll to next image
   * - Fade in new image
   * - Update current index
   */
  const handleSwipeLeft = useCallback(() => {
    if (currentIndex < exampleImages.length - 1) {
      opacity.value = withTiming(0, {duration: 150}, () => {
        opacity.value = withTiming(1, {duration: 150});
      });

      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
    }
  }, [currentIndex, opacity]);

  /**
   * Handle swipe to previous image (right swipe)
   * 
   * Same animation logic as handleSwipeLeft but in reverse direction
   */
  const handleSwipeRight = useCallback(() => {
    if (currentIndex > 0) {
      opacity.value = withTiming(0, {duration: 150}, () => {
        opacity.value = withTiming(1, {duration: 150});
      });

      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      flatListRef.current?.scrollToIndex({
        index: prevIndex,
        animated: true,
      });
    }
  }, [currentIndex, opacity]);

  /**
   * Handle FlatList scroll events
   * Updates current index when user scrolls programmatically
   */
  const handleScroll = useCallback((event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);
    
    if (index !== currentIndex && index >= 0 && index < exampleImages.length) {
      setCurrentIndex(index);
    }
  }, [currentIndex]);

  /**
   * Get item layout for FlatList optimization
   * Improves scroll performance by pre-calculating item positions
   */
  const getItemLayout = useCallback(
    (_, index) => ({
      length: SCREEN_WIDTH,
      offset: SCREEN_WIDTH * index,
      index,
    }),
    []
  );

  /**
   * Render individual image item
   * 
   * Each item is wrapped in ZoomableImage component which handles:
   * - Pinch-to-zoom
   * - Pan gesture
   * - Swipe navigation callbacks
   */
  const renderItem = useCallback(
    ({item, index}) => {
      // Enable swipe only for the currently visible image
      const enableSwipe = index === currentIndex;

      return (
        <View style={styles.imageItem}>
          <ZoomableImage
            uri={item.uri}
            onSwipeLeft={handleSwipeLeft}
            onSwipeRight={handleSwipeRight}
            enableSwipe={enableSwipe}
          />
        </View>
      );
    },
    [currentIndex, handleSwipeLeft, handleSwipeRight]
  );

  /**
   * Animated style for fade transitions
   * Applied to the entire FlatList for smooth transitions
   */
  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  /**
   * Handle FlatList scroll to index errors
   * Fallback to scrollToOffset if scrollToIndex fails
   */
  const handleScrollToIndexFailed = useCallback((info) => {
    const wait = new Promise(resolve => setTimeout(resolve, 500));
    wait.then(() => {
      flatListRef.current?.scrollToOffset({
        offset: info.averageItemLength * info.index,
        animated: true,
      });
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.listContainer, animatedStyle]}>
        <FlatList
          ref={flatListRef}
          data={exampleImages}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          getItemLayout={getItemLayout}
          onScrollToIndexFailed={handleScrollToIndexFailed}
          initialScrollIndex={0}
        />
      </Animated.View>

      {/* Image index indicator */}
      <View style={styles.indicatorContainer}>
        <Text style={styles.indicatorText}>
          {currentIndex + 1} / {exampleImages.length}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  listContainer: {
    flex: 1,
  },
  imageItem: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  indicatorContainer: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingVertical: 10,
  },
  indicatorText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
  },
});

export default GalleryScreen;











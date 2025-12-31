/**
 * Image Loading Utilities
 * Handles loading images from both local device storage and remote URLs
 */

import RNFS from 'react-native-fs';

/**
 * Check if a path is a remote URL
 * @param {string} path - Image path or URL
 * @returns {boolean} - True if path is a remote URL
 */
export const isRemoteUrl = (path) => {
  return path && (path.startsWith('http://') || path.startsWith('https://'));
};

/**
 * Get the appropriate source URI for an image
 * @param {string} path - Image path (local or remote)
 * @returns {Promise<string>} - Resolved URI for the image
 */
export const getImageUri = async (path) => {
  if (isRemoteUrl(path)) {
    // Return remote URL as-is
    return path;
  } else {
    // For local files, ensure the path is correct
    // react-native-fs provides file:// prefix for local files
    if (path.startsWith('file://')) {
      return path;
    }
    // If path doesn't start with file://, check if it's an absolute path
    if (path.startsWith('/')) {
      return `file://${path}`;
    }
    // Otherwise, assume it's relative to the app's document directory
    return `${RNFS.DocumentDirectoryPath}/${path}`;
  }
};

/**
 * Preload an image to check if it exists and is accessible
 * @param {string} uri - Image URI
 * @returns {Promise<boolean>} - True if image is accessible
 */
export const preloadImage = (uri) => {
  return new Promise((resolve) => {
    if (isRemoteUrl(uri)) {
      // For remote URLs, we'll let the Image component handle loading
      resolve(true);
    } else {
      // For local files, check if file exists
      RNFS.exists(uri.replace('file://', ''))
        .then((exists) => resolve(exists))
        .catch(() => resolve(false));
    }
  });
};











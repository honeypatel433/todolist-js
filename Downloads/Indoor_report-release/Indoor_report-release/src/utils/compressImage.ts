/**
 * Get preview image from base64 or image data
 */
export const getPreviewImage = (imageData: string): string => {
  // If it's already a data URL, return as is
  if (imageData?.startsWith('data:')) {
    return imageData;
  }
  // Otherwise assume it's base64 encoded and convert
  return `data:image/jpeg;base64,${imageData}`;
};

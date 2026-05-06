import { useState, useEffect } from 'react';

export function useImagePreloader(imageUrls: string[]) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const totalImages = imageUrls.length;
    const imageElements: HTMLImageElement[] = [];

    if (totalImages === 0) {
      setIsLoaded(true);
      return;
    }

    const preloadImage = (url: string, index: number) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalImages) {
          setIsLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === totalImages) {
          setIsLoaded(true);
        }
      };
      imageElements[index] = img;
    };

    imageUrls.forEach((url, index) => {
      preloadImage(url, index);
    });

    setImages(imageElements);
  }, [imageUrls]);

  return { images, isLoaded };
}

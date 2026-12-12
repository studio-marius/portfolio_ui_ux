import { useEffect, useState, type RefObject } from 'react';

/**
 * True once every image inside the element has finished loading (or failed, so nothing waits
 * forever). Lazy images count once they have loaded after scrolling into view. Starts false, so
 * the prerendered HTML matches the first render in the browser.
 */
export function useImagesLoaded(ref: RefObject<HTMLElement | null>): boolean {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const checkImages = () => {
      const images = Array.from(element.querySelectorAll('img'));
      if (images.every((image) => image.complete)) setIsLoaded(true);
    };

    checkImages();
    // Load and error don't bubble, so they are caught on the way down.
    element.addEventListener('load', checkImages, true);
    element.addEventListener('error', checkImages, true);
    return () => {
      element.removeEventListener('load', checkImages, true);
      element.removeEventListener('error', checkImages, true);
    };
  }, [ref]);

  return isLoaded;
}

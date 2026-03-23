import React, { useState, useEffect, RefObject } from 'react';

// A hook to determine if an element is visible in the viewport
export function useIntersectionObserver(
  elementRef: RefObject<Element>,
  { threshold = 0.1, root = null, rootMargin = '0%' }: IntersectionObserverInit = {}
): boolean {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Client-side only
    if (typeof window.IntersectionObserver === 'undefined' || !elementRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // We only want to trigger this once
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, root, rootMargin }
    );

    const currentElement = elementRef.current;
    observer.observe(currentElement);

    return () => {
      observer.unobserve(currentElement);
    };
  }, [elementRef, threshold, root, rootMargin]);

  return isVisible;
}

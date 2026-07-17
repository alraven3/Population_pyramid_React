import { useRef, useState, useEffect } from "react";

/**
 * Measures the rendered width of a container element via ResizeObserver.
 * Returns a ref to attach and the current width in pixels (falls back to
 * defaultWidth until the first measurement arrives).
 */
export function useContainerWidth(defaultWidth = 1200) {
  const ref = useRef(null);
  const [width, setWidth] = useState(defaultWidth);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setWidth(entry.contentRect.width);
      }
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return [ref, width];
}

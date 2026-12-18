import { useEffect, useState } from "react";
import { imageBackground, imageUrl } from "@/lib/image-url";

const poster = imageBackground("/assets/images/hero/bg-poster.webp");
const animationPath = "/assets/images/hero/bg-animated.webp";
const animation = imageBackground(animationPath);

export function useHeroBackground() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return;

    let job;
    let image;
    const loadAnimation = () => {
      image = new window.Image();
      image.fetchPriority = "low";
      image.onload = () => setAnimated(true);
      image.src = imageUrl(animationPath);
    };
    const useIdleCallback = typeof window.requestIdleCallback === "function";
    const scheduleAnimation = () => {
      job = useIdleCallback
        ? window.requestIdleCallback(loadAnimation, { timeout: 1500 })
        : window.setTimeout(loadAnimation, 250);
    };

    if (document.readyState === "complete") scheduleAnimation();
    else window.addEventListener("load", scheduleAnimation, { once: true });

    return () => {
      window.removeEventListener("load", scheduleAnimation);
      if (image) image.onload = null;
      if (job !== undefined) {
        if (useIdleCallback) window.cancelIdleCallback(job);
        else window.clearTimeout(job);
      }
    };
  }, []);

  return animated ? animation : poster;
}

import { useState, useEffect } from "react";
import { useThrottle } from "../hooks/useThrottle";
export default function Progress() {
  const [percent, set] = useState(0);
  const progress = useThrottle(percent);
  useEffect(() => {
    function update() {
      const height = document.documentElement.scrollHeight - innerHeight;
      set(
        height > 0
          ? Math.min(100, Math.max(0, Math.round((scrollY / height) * 100)))
          : 0,
      );
    }
    update();
    window.addEventListener("scroll", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);
  return (
    <div className="progress">
      Scroll progress {progress}% <progress max="100" value={progress} />
    </div>
  );
}

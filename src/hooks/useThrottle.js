import { useState, useEffect, useRef } from "react";
export function useThrottle(value, limit = 500) {
  const [result, set] = useState(value);
  const last = useRef(0);
  useEffect(() => {
    const timer = setTimeout(
      () => {
        last.current = Date.now();
        set(value);
      },
      Math.max(0, limit - Date.now() + last.current),
    );
    return () => clearTimeout(timer);
  }, [value, limit]);
  return result;
}

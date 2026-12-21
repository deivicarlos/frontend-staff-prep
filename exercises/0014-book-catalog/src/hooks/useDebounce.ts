import { useEffect, useState } from "react";

export function useDebounce(str: string) {
  const [debounced, setDebounced] = useState(str);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebounced(str);
    }, 250);

    return () => {
      clearTimeout(timerId);
    };
  }, [str]);

  return debounced;
}

import { useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/localstorage";

export function useLocalStorageState<T>(key: string, initial: T) {
  const [state, setState] = useState<T>(() => {
    const stored = getLocalStorage(key) as T | undefined;
    return stored === undefined ? initial : stored;
  });

  useEffect(() => {
    setLocalStorage(key, state);
  }, [key, state]);

  return [state, setState] as const;
}

export default useLocalStorageState;

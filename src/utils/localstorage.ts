export const getLocalStorage = <T>(name: string): T | undefined => {
  const item = localStorage.getItem(name);
  if (!item) return undefined;

  try {
    return JSON.parse(item) as T;
  } catch {
    return undefined;
  }
};

export const setLocalStorage = <T>(name: string, items: T): void => {
  localStorage.setItem(name, JSON.stringify(items));
};

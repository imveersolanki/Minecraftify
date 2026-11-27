import { useCallback, useEffect } from "react";

declare global {
  interface Window {
    minecraftifyLegacy?: {
      mount: () => void;
      click: (id: string) => void;
      setViewMode: (value: string) => void;
    };
  }
}

export function useLegacyBridge() {
  useEffect(() => {
    window.minecraftifyLegacy?.mount();
  }, []);

  const click = useCallback((id: string) => {
    window.minecraftifyLegacy?.click(id);
  }, []);

  const setViewMode = useCallback((value: string) => {
    window.minecraftifyLegacy?.setViewMode(value);
  }, []);

  return { click, setViewMode };
}

import { useState, useCallback } from "react";

/**
 * useToast — lightweight toast notification manager.
 * Returns { toast, showToast, clearToast }.
 */
export function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "info") => {
    // bump key so the same message can retrigger the animation
    setToast({ message, type, key: Date.now() });
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  return { toast, showToast, clearToast };
}

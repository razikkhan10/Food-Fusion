"use client";
/**
 * useWakeLock - keeps the screen awake (Screen Wake Lock API). Use on KDS and Waiter screens
 * so tablet/phone does not sleep. Silently does nothing where unsupported.
 */
import { useEffect } from "react";

export function useWakeLock(enabled = true) {
  useEffect(() => {
    if (!enabled || !("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    const request = async () => {
      try {
        lock = await navigator.wakeLock.request("screen");
      } catch {
        /* denied (e.g. low battery) - ignore */
      }
    };
    request();
    // The lock is released when the tab is hidden; re-acquire when visible again.
    const onVisible = () => document.visibilityState === "visible" && request();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      lock?.release().catch(() => {});
    };
  }, [enabled]);
}

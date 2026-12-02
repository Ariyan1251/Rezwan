import * as React from "react";

export type RefreshTier = "standard" | "high" | "ultra";

export interface DisplayRefreshInfo {
  /** Detected native display refresh rate (e.g. 60, 90, 120, 144, 165, 240). */
  targetHz: number;
  /** Target frame budget in milliseconds (1000 / targetHz). */
  frameBudgetMs: number;
  /** Coarse tier classification for adaptive GPU budgeting. */
  tier: RefreshTier;
}

const STANDARD_TIERS = [60, 75, 90, 120, 144, 165, 240] as const;
const SAMPLE_WINDOW = 22;
const REPROBE_INTERVAL_MS = 6000;

const DEFAULT_INFO: DisplayRefreshInfo = {
  targetHz: 60,
  frameBudgetMs: 1000 / 60,
  tier: "standard",
};

let currentInfo: DisplayRefreshInfo = DEFAULT_INFO;
const listeners = new Set<() => void>();

let probing = false;
let probeRaf = 0;
let reprobeTimer: number | null = null;
let dprMedia: MediaQueryList | null = null;
let listenersAttached = false;

function classifyTier(hz: number): RefreshTier {
  if (hz >= 165) return "ultra";
  if (hz >= 85) return "high";
  return "standard";
}

function snapToRefreshTier(rawHz: number): number {
  const clamped = Math.max(30, Math.min(240, rawHz));
  for (const tier of STANDARD_TIERS) {
    if (Math.abs(clamped - tier) / tier <= 0.085) {
      return tier;
    }
  }
  return Math.round(clamped);
}

function updateInfo(targetHz: number) {
  if (targetHz === currentInfo.targetHz) return;
  currentInfo = {
    targetHz,
    frameBudgetMs: 1000 / targetHz,
    tier: classifyTier(targetHz),
  };
  for (const listener of listeners) {
    listener();
  }
}

function runProbe() {
  if (typeof window === "undefined" || probing || document.hidden) return;
  probing = true;

  const deltas: number[] = [];
  let last = 0;

  const step = (now: number) => {
    if (listeners.size === 0 || document.hidden) {
      probing = false;
      probeRaf = 0;
      return;
    }

    if (last > 0) {
      const dt = now - last;
      if (dt >= 2.5 && dt <= 60) {
        deltas.push(dt);
      }
    }
    last = now;

    if (deltas.length < SAMPLE_WINDOW) {
      probeRaf = window.requestAnimationFrame(step);
      return;
    }

    probing = false;
    probeRaf = 0;

    deltas.sort((a, b) => a - b);
    // Use the 30th percentile of clean vsync intervals so occasional main-thread
    // stalls don't mask a 120Hz/144Hz/240Hz display as 60Hz.
    const idx = Math.min(deltas.length - 1, Math.floor(deltas.length * 0.3));
    const representativeDt = deltas[idx];
    if (representativeDt > 0) {
      updateInfo(snapToRefreshTier(1000 / representativeDt));
    }
  };

  probeRaf = window.requestAnimationFrame(step);
}

function bindDprWatcher() {
  if (typeof window === "undefined" || !window.matchMedia) return;
  if (dprMedia) {
    dprMedia.removeEventListener("change", handleDisplayChange);
  }
  dprMedia = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
  dprMedia.addEventListener("change", handleDisplayChange);
}

function handleDisplayChange() {
  bindDprWatcher();
  runProbe();
}

function handleVisibilityChange() {
  if (!document.hidden && listeners.size > 0) {
    runProbe();
  }
}

function attachGlobalWatchers() {
  if (typeof window === "undefined" || listenersAttached) return;
  listenersAttached = true;

  bindDprWatcher();
  window.addEventListener("resize", handleDisplayChange, { passive: true });
  document.addEventListener("visibilitychange", handleVisibilityChange);
  reprobeTimer = window.setInterval(() => {
    if (!document.hidden && listeners.size > 0) {
      runProbe();
    }
  }, REPROBE_INTERVAL_MS);
}

function detachGlobalWatchers() {
  if (typeof window === "undefined" || !listenersAttached) return;
  listenersAttached = false;

  if (probeRaf) {
    window.cancelAnimationFrame(probeRaf);
    probeRaf = 0;
  }
  probing = false;

  if (reprobeTimer !== null) {
    window.clearInterval(reprobeTimer);
    reprobeTimer = null;
  }
  if (dprMedia) {
    dprMedia.removeEventListener("change", handleDisplayChange);
    dprMedia = null;
  }
  window.removeEventListener("resize", handleDisplayChange);
  document.removeEventListener("visibilitychange", handleVisibilityChange);
}

export function getDisplayRefreshSnapshot(): DisplayRefreshInfo {
  return currentInfo;
}

export function getCachedTargetHz(): number {
  return currentInfo.targetHz;
}

export function subscribeDisplayRefresh(listener: () => void): () => void {
  listeners.add(listener);
  if (listeners.size === 1) {
    attachGlobalWatchers();
    runProbe();
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      detachGlobalWatchers();
    }
  };
}

/**
 * Subscribes to the device's live refresh rate (60Hz / 90Hz / 120Hz / 144Hz+)
 * and automatically re-adapts when moving between monitors or changing power modes.
 */
export function useDisplayRefresh(): DisplayRefreshInfo {
  return React.useSyncExternalStore(
    subscribeDisplayRefresh,
    getDisplayRefreshSnapshot,
    () => DEFAULT_INFO
  );
}

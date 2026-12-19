"use client";

import { logEvent as firebaseLogEvent } from "firebase/analytics";
import Clarity from "@microsoft/clarity";
import { getFirebaseAnalytics } from "./firebase";

const CLARITY_PROJECT_ID =
  process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? "zvmfsvkrfo";

export type AnalyticsEventParams = Record<
  string,
  string | number | boolean | undefined
>;

let initialized = false;
let analyticsEnabled = false;
let clarityReady = false;
const pendingClarityEvents: string[] = [];

function shouldTrackHost(): boolean {
  const host = window.location.hostname;
  return host !== "localhost" && host !== "127.0.0.1" && host !== "::1";
}

function initClarity(): void {
  try {
    Clarity.init(CLARITY_PROJECT_ID);
    Clarity.setTag("site", "tarun-r-s-portfolio");
    clarityReady = true;
  } catch (error) {
    console.error("[analytics] Failed to initialize Microsoft Clarity", error);
    return;
  }

  while (pendingClarityEvents.length > 0) {
    const name = pendingClarityEvents.shift();
    if (!name) continue;
    try {
      Clarity.event(name);
    } catch (error) {
      console.error(`[analytics] Failed to send Clarity event "${name}"`, error);
    }
  }
}

export function initAnalytics(): void {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  if (!shouldTrackHost()) {
    console.info(
      "[analytics] Skipping analytics initialization on localhost",
    );
    return;
  }

  analyticsEnabled = true;

  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(() => initClarity(), { timeout: 3000 });
  } else {
    window.setTimeout(initClarity, 1500);
  }

  void getFirebaseAnalytics();
}

export function logAnalyticsEvent(
  name: string,
  params: AnalyticsEventParams = {},
): void {
  if (typeof window === "undefined") return;

  if (!initialized) {
    initAnalytics();
  }

  if (!analyticsEnabled) return;

  if (clarityReady) {
    try {
      Clarity.event(name);
    } catch (error) {
      console.error(
        `[analytics] Failed to send Clarity event "${name}"`,
        error,
      );
    }
  } else {
    pendingClarityEvents.push(name);
  }

  const cleanParams: Record<string, string | number | boolean> = {};
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      cleanParams[key] = value;
    }
  });

  void getFirebaseAnalytics().then((analytics) => {
    if (!analytics) return;
    try {
      firebaseLogEvent(analytics, name, cleanParams);
    } catch (error) {
      console.error(
        `[analytics] Failed to send Firebase event "${name}"`,
        error,
      );
    }
  });
}

export function setAnalyticsTag(key: string, value: string | string[]): void {
  if (typeof window === "undefined" || !analyticsEnabled) return;
  try {
    Clarity.setTag(key, value);
  } catch (error) {
    console.error(`[analytics] Failed to set Clarity tag "${key}"`, error);
  }
}

import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  getAnalytics,
  isSupported,
  type Analytics,
} from "firebase/analytics";

const firebaseConfig = {
  apiKey:
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY ??
    "AIzaSyBYfwIWjO6mOWwX6cgB3GTanKO_dG3tLFE",
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ??
    "portfolio-3bbf2.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "portfolio-3bbf2",
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ??
    "portfolio-3bbf2.firebasestorage.app",
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "542437959629",
  appId:
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID ??
    "1:542437959629:web:c3fa89db8b2063c8b70684",
  measurementId:
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID ?? "G-CC1FY6R4FW",
};

let analyticsPromise: Promise<Analytics | null> | null = null;

export function getFirebaseApp(): FirebaseApp {
  return getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
}

export function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === "undefined") {
    return Promise.resolve(null);
  }

  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((supported) => {
        if (!supported) {
          console.warn(
            "[analytics] Firebase Analytics is not supported in this browser",
          );
          return null;
        }
        return getAnalytics(getFirebaseApp());
      })
      .catch((error) => {
        console.error("[analytics] Failed to initialize Firebase Analytics", error);
        return null;
      });
  }

  return analyticsPromise;
}

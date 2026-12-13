import { initializeApp } from "firebase/app";
import { getAnalytics, setAnalyticsCollectionEnabled } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDN1QLdt2nfT8EiTeFwmOJbBWQGmGSFWhw",
  authDomain: "websitereact-cd7e9.firebaseapp.com",
  projectId: "websitereact-cd7e9",
  storageBucket: "websitereact-cd7e9.firebasestorage.app",
  messagingSenderId: "629387179127",
  appId: "1:629387179127:web:678483370ad04faa688272",
  measurementId: "G-7XD00JQPCT",
};

let analytics = null;

// Sets cookies, so call it only once the visitor has agreed.
export const startAnalytics = () => {
  analytics ??= getAnalytics(initializeApp(firebaseConfig));
  setAnalyticsCollectionEnabled(analytics, true);
};

export const stopAnalytics = () => {
  if (analytics) setAnalyticsCollectionEnabled(analytics, false);
};

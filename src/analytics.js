import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDN1QLdt2nfT8EiTeFwmOJbBWQGmGSFWhw",
  authDomain: "websitereact-cd7e9.firebaseapp.com",
  projectId: "websitereact-cd7e9",
  storageBucket: "websitereact-cd7e9.firebasestorage.app",
  messagingSenderId: "629387179127",
  appId: "1:629387179127:web:678483370ad04faa688272",
  measurementId: "G-7XD00JQPCT",
};

// Sets cookies, so call it only once the visitor has agreed.
export const startAnalytics = () => getAnalytics(initializeApp(firebaseConfig));

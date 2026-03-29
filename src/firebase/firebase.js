// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics"
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyDvN9hjEHZwmImBjVaMxZYOBgQgmNmIPO0",
  authDomain: "userlogin-8dd44.firebaseapp.com",
  projectId: "userlogin-8dd44",
  storageBucket: "userlogin-8dd44.firebasestorage.app",
  messagingSenderId: "324535836295",
  appId: "1:324535836295:web:c7621c2037e3ee4c95e222",
  measurementId: "G-X95H8BB196"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app)
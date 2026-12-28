// Shared Firebase setup used by the login page and the Student Dashboard.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// Firebase web config is public by design; access is enforced by Firebase Authentication.
export const firebaseConfig = {
  apiKey: "AIzaSyAwst62ocsXLOWJJzio5WvNLL13EX0FrWE",
  authDomain: "baffa-gaming.firebaseapp.com",
  projectId: "baffa-gaming",
  storageBucket: "baffa-gaming.firebasestorage.app",
  messagingSenderId: "1007147741853",
  appId: "1:1007147741853:web:5417f1355c535abc475a74",
  measurementId: "G-EJTR42ZJ6D"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const DASHBOARD_URL = "/baffa-gaming-academy/dashboard.html";
export const LOGIN_URL = "/";

const FRIENDLY = {
  "auth/invalid-credential": "Incorrect email or password. Please try again.",
  "auth/wrong-password": "Incorrect email or password. Please try again.",
  "auth/user-not-found": "No student account uses this email. Create a new one below.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/email-already-in-use": "An account with this email already exists. Log in instead.",
  "auth/weak-password": "Choose a stronger password with at least 6 characters.",
  "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
  "auth/network-request-failed": "Network error. Check your internet connection and try again.",
  "auth/user-disabled": "This account has been disabled. Please contact the academy."
};

export const friendlyError = error => FRIENDLY[error?.code] || "Something went wrong. Please try again.";

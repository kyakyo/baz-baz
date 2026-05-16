// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBNUH9Pdr8NwH2q98aOEJ0wFZwSeebnODU",
  authDomain: "united-community-b258c.firebaseapp.com",
  projectId: "united-community-b258c",
  storageBucket: "united-community-b258c.firebasestorage.app",
  messagingSenderId: "438490443641",
  appId: "1:438490443641:web:962b94cc7c210b80e749a8",
  measurementId: "G-XWQ46KGYPF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
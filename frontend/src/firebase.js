// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCjCl-xAuoMXntF3zV5V-IyGw1UMHyPglU",
  authDomain: "interviewiq-ai-67f24.firebaseapp.com",
  projectId: "interviewiq-ai-67f24",
  storageBucket: "interviewiq-ai-67f24.firebasestorage.app",
  messagingSenderId: "529494308906",
  appId: "1:529494308906:web:d08e0ea0ed28528143eb53"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
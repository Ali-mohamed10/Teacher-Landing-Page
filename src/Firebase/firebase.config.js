// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCVo-v7AlvsNVmMp94uhmKiCpCels2wYHs",
  authDomain: "teacher-95b12.firebaseapp.com",
  projectId: "teacher-95b12",
  storageBucket: "teacher-95b12.firebasestorage.app",
  messagingSenderId: "632199901206",
  appId: "1:632199901206:web:1f3187b18f9813cb870537",
  measurementId: "G-0NJHPWP8H1",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;

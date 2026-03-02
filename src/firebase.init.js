// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBHWmtpxQOUj4KlONVbdDbFv_6s59fTNz0",
  authDomain: "auth-integration-private-f5bc5.firebaseapp.com",
  projectId: "auth-integration-private-f5bc5",
  storageBucket: "auth-integration-private-f5bc5.firebasestorage.app",
  messagingSenderId: "568035266241",
  appId: "1:568035266241:web:0db28b660a60ad90758e40"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCp-LfozVypM0zyzoeFJRMPHZV3FIANfFY",
  authDomain: "laser-scanner-fa514.firebaseapp.com",
  databaseURL: "https://laser-scanner-fa514-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "laser-scanner-fa514",
  storageBucket: "laser-scanner-fa514.firebasestorage.app",
  messagingSenderId: "476242080920",
  appId: "1:476242080920:web:2e7aa5c5a65c5bcccdcced",
  measurementId: "G-KPJFQZ37SJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };

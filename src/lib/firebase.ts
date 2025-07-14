
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCfHKTG4_YKSM-QQMc8tJi0Ho5FO0ARiuQ",
  authDomain: "exclusive-car-fd399.firebaseapp.com",
  projectId: "exclusive-car-fd399",
  storageBucket: "exclusive-car-fd399.firebasestorage.app",
  messagingSenderId: "1012992268223",
  appId: "1:1012992268223:web:6fdbcc91d9c991f9b7330a",
  measurementId: "G-VQ6XVHF7JW"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, db, auth, storage };

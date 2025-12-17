// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCsl71zSX1Ca6gHBfRap04n6dof-TFWCf8",
  authDomain: "smartmat-reminder.firebaseapp.com",
  databaseURL: "https://smartmat-reminder-default-rtdb.firebaseio.com",
  projectId: "smartmat-reminder",
  storageBucket: "smartmat-reminder.appspot.com",
  messagingSenderId: "738018000916",
  appId: "1:738018000916:web:6c5f81a46a186c91ff6701",
  measurementId: "G-WQ4V326ZWK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database and export it
const db = getDatabase(app);

export { db };


import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAb_SGz3N4taXlkJw5aARHE94LXakkfg3M",
  authDomain: "project-iot-steward.firebaseapp.com",
  databaseURL: "https://project-iot-steward-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "project-iot-steward",
  storageBucket: "project-iot-steward.firebasestorage.app",
  messagingSenderId: "1068914873918",
  appId: "1:1068914873918:web:9dc8b676c937e7fccba36f",
  measurementId: "G-E4SH94DW59"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Authentication
const auth = getAuth(app);

// Realtime Database
const database = getDatabase(app);

export { app, auth, database };

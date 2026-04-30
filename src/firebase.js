// Import Firebase core
import { initializeApp } from "firebase/app";

// 🔥 Import Firestore (IMPORTANT)
import { getFirestore } from "firebase/firestore";

// Your config (same as yours)
const firebaseConfig = {
  apiKey: "AIzaSyAkcHFEaoxx3wi0r6jff2w6-1C4QV687mg",
  authDomain: "api-all-e6967.firebaseapp.com",
  projectId: "api-all-e6967",
  storageBucket: "api-all-e6967.firebasestorage.app",
  messagingSenderId: "590593956010",
  appId: "1:590593956010:web:18ee370d1ea93be02e58d3",
  measurementId: "G-2SYTTLVWG6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export Firestore database
export const db = getFirestore(app);
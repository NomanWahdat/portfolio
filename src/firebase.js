import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";

import { getStorage } from "firebase/storage";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6RwPMZ6b3K-4N5DCZiwb95P4vidA_oC0",
  authDomain: "portfolio-web-8afbb.firebaseapp.com",
  projectId: "portfolio-web-8afbb",
  storageBucket: "portfolio-web-8afbb.firebasestorage.app",
  messagingSenderId: "697269979751",
  appId: "1:697269979751:web:fba7f5e7a7687186bc22c2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 
// Initialize Firestore Database
const db = getFirestore(app);
 
// Initialize Firebase Storage (for profile images in comments)
const storage = getStorage(app);
 
// Export all necessary modules
export { 
  db, 
  storage,
  collection, 
  addDoc,
  getDocs
};
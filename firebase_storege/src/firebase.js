import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyA2V0D4NSGMSWxq_gKqhJ72T8yCa9cZDCK",
  authDomain: "fir-storage-90b80.firebaseapp.com",
  projectId: "fir-storage-90b80",
  storageBucket: "fir-storage-90b80.firebasestorage.app",
  messagingSenderId: "1043038209076",
  appId: "1:1043038209076:web:0076d8b89e7c8dc575b661",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
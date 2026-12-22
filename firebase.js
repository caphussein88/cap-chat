import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBCXscnVpH7hsFA2RAdBwr4WEDn2d0b518",
  authDomain: "cap-chat-67054.firebaseapp.com",
  projectId: "cap-chat-67054",
  storageBucket: "cap-chat-67054.firebasestorage.app",
  messagingSenderId: "490208637155",
  appId: "1:490208637155:web:e30e87cce29e2dfdd295d6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

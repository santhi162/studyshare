
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import { getStorage } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-storage.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAS0TSZcqacaamVdHjdbADp6YZXUOJJmBM",
  authDomain: "study-share-fd6d7.firebaseapp.com",
  projectId: "study-share-fd6d7",
  storageBucket: "study-share-fd6d7.firebasestorage.app",
  messagingSenderId: "899396380498",
  appId: "1:899396380498:web:2943031f3aef3bf8b47c8b",
  measurementId: "G-V54LRZETD9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

console.log("StudyShare Firebase connected successfully!");

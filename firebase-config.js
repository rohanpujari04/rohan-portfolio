
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAF5evE7uSENOqFS_V3lXy2D6NoRKgaOw4",
  authDomain: "portfolio-01-33cde.firebaseapp.com",
  projectId: "portfolio-01-33cde",
  storageBucket: "portfolio-01-33cde.firebasestorage.app",
  messagingSenderId: "560525707700",
  appId: "1:560525707700:web:cb42265128186dc2eb4ae1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

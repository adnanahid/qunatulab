import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCQsYhdHXx10ragK5FDmbrBiGwlOjvDQIs",
  authDomain: "quantulab.firebaseapp.com",
  projectId: "quantulab",
  storageBucket: "quantulab.firebasestorage.app",
  messagingSenderId: "538337875000",
  appId: "1:538337875000:web:71a52be88808fb68c602cd"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
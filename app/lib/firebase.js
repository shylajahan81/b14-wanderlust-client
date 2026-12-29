import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCg86wUhe38ljZfQBNusnlsSJv1WBYKidE",
  authDomain: "b14-wanderlust-client.firebaseapp.com",
  projectId: "b14-wanderlust-client",
  storageBucket: "b14-wanderlust-client.firebasestorage.app",
  messagingSenderId: "481735592659",
  appId: "1:481735592659:web:0bddba7327dd1d839b6226",
  measurementId: "G-LKSTBP1LGD"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider, signInWithPopup };
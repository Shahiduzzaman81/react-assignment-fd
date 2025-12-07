import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQxWUxqU5rHagk1vu4DfxdWEYLwhHQLnk",
  authDomain: "react-assignment-beabb.firebaseapp.com",
  projectId: "react-assignment-beabb",
  storageBucket: "react-assignment-beabb.firebasestorage.app",
  messagingSenderId: "244100103998",
  appId: "1:244100103998:web:4c6af2ec2e6af088ecb66f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
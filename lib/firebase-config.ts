import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyBoATch0UUUnaGcZxbcw7zXu_v6FZu87Hw",
  authDomain: "trufe-assignment.firebaseapp.com",
  projectId: "trufe-assignment",
  storageBucket: "trufe-assignment.firebasestorage.app",
  messagingSenderId: "954317835127",
  appId: "1:954317835127:web:8dd8218c5fea43c2d2af72",
  measurementId: "G-B1S1YEMNH9",
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)

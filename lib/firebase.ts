import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyCwOx1VwVbSMbfDsv4NGxtnNIdPPjzv2hM",
  authDomain: "plant-care-d8570.firebaseapp.com",
  projectId: "plant-care-d8570",
  storageBucket: "plant-care-d8570.firebasestorage.app",
  messagingSenderId: "183775234356",
  appId: "1:183775234356:web:25219b16ac09b3967bbd61",
  measurementId: "G-JD85TMYJSV"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

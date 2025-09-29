
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyBdGSyL3E2v3KIE6fP8cIRwkyLfcOpQoks",
  authDomain: "webcarros-1e56e.firebaseapp.com",
  projectId: "webcarros-1e56e",
  storageBucket: "webcarros-1e56e.firebasestorage.app",
  messagingSenderId: "891411246333",
  appId: "1:891411246333:web:02aaf974ca2c7109ad2294"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { db, auth, storage};
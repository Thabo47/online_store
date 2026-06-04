import { initializeApp, getApp, getApps } from "firebase/app";
import { initializeAuth, getAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const firebaseConfig = {
  apiKey: "AIzaSyC75BSFJFKTgvTJn5a05Mk0w-kdmDuaTbE",
  authDomain: "onlinedelivery-88c6c.firebaseapp.com",
  projectId: "onlinedelivery-88c6c",
  storageBucket: "onlinedelivery-88c6c.firebasestorage.app",
  messagingSenderId: "653557227553",
  appId: "1:653557227553:web:0b421ed261f31faef58360",
  measurementId: "G-TDS4RPT11M"
};

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const firebaseAuth =
  Platform.OS === "web"
    ? getAuth(firebaseApp)
    : initializeAuth(firebaseApp, {
        persistence: getReactNativePersistence(AsyncStorage)
      });
export const firestoreDb = getFirestore(firebaseApp);

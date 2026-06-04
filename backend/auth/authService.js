import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut
} from "firebase/auth";
import { firebaseAuth } from "@/backend/firebase/config";
import { getFirebaseUserProfile, loginWithFirebaseStore, upsertFirebaseUserProfile } from "@/backend/firebase/firestore";

const TOKEN_KEY = "mabenkeleng-token";
const SESSION_KEY = "mabenkeleng-session";

const authMessageFor = (error) => {
  const code = error?.code ?? "";

  if (code.includes("invalid-email")) {
    return "Please enter a valid email address.";
  }

  if (code.includes("weak-password")) {
    return "Password must be at least 6 characters.";
  }

  if (code.includes("email-already-in-use")) {
    return "This email already has an account. Please sign in instead.";
  }

  if (code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found")) {
    return "Email or password is incorrect.";
  }

  return error?.message ?? "Authentication failed. Please try again.";
};

const persistSession = async (firebaseUser, profile) => {
  const token = await firebaseUser.getIdToken();
  const session = { ...profile, token };

  await AsyncStorage.setItem(TOKEN_KEY, token);
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
};

export const registerWithFirebase = async ({ email, password, role = "customer", name }) => {
  try {
    const credential = await createUserWithEmailAndPassword(firebaseAuth, email.trim(), password);
    const profile = await upsertFirebaseUserProfile({
      userId: credential.user.uid,
      email: credential.user.email,
      role,
      name
    });

    return persistSession(credential.user, profile);
  } catch (error) {
    throw new Error(authMessageFor(error));
  }
};

export const loginWithFirebase = async ({ email, password, role = "customer", name }) => {
  const safeRole = role === "driver" ? "driver" : "customer";

  if (!password) {
    const user = await loginWithFirebaseStore({ email, role: safeRole, name });
    await AsyncStorage.setItem(TOKEN_KEY, `profile-${user.id}`);
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  }

  try {
    const credential = await signInWithEmailAndPassword(firebaseAuth, email.trim(), password);
    const savedProfile = await getFirebaseUserProfile(credential.user.uid);
    const profile = savedProfile ?? await upsertFirebaseUserProfile({
      userId: credential.user.uid,
      email: credential.user.email,
      role: safeRole,
      name
    });

    return persistSession(credential.user, profile);
  } catch (error) {
    throw new Error(authMessageFor(error));
  }
};

export const getSessionToken = () => AsyncStorage.getItem(TOKEN_KEY);
export const getSavedSession = async () => {
  const value = await AsyncStorage.getItem(SESSION_KEY);
  return value ? JSON.parse(value) : null;
};

export const saveSession = async (user) => {
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
};

export const clearSavedSession = async () => {
  await firebaseSignOut(firebaseAuth).catch(() => {});
  await AsyncStorage.multiRemove([TOKEN_KEY, SESSION_KEY]);
};

export const subscribeAuthSession = (onSession) =>
  onAuthStateChanged(firebaseAuth, async (firebaseUser) => {
    if (!firebaseUser) {
      onSession(null);
      return;
    }

    const profile = await getFirebaseUserProfile(firebaseUser.uid);
    if (profile) {
      onSession(await persistSession(firebaseUser, profile));
    }
  });

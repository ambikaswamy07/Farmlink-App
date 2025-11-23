// app/services/auth.js
import { router } from "expo-router";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../firebaseConfig"; // ✅ correct path

// ✅ Signup function
export const handleSignup = async (email, password) => {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("✅ Signup successful!");
    router.replace("/(tabs)");
  } catch (error) {
    alert("❌ Signup failed: " + error.message);
  }
};

// ✅ Login function
export const handleLogin = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("✅ Login successful!");
    router.replace("/(tabs)");
  } catch (error) {
    alert("❌ Login failed: " + error.message);
  }
};

// ✅ Logout function
export const handleLogout = async () => {
  try {
    await signOut(auth);
    alert("👋 Logged out successfully!");
    router.replace("/login");
  } catch (error) {
    alert("❌ Logout failed: " + error.message);
  }
};
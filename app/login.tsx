// app/login.tsx
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { auth, db } from "./firebaseConfig"; // <-- matches the file you showed

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [role, setRole] = useState<"farmer" | "buyer">("farmer");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup() {
    if (!email || !password) return Alert.alert("Missing", "Enter email and password");
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (name) await updateProfile(cred.user, { displayName: name });

      // store user doc with role + phone
      await setDoc(doc(db, "users", cred.user.uid), {
        uid: cred.user.uid,
        displayName: name || "",
        phone: phone || "",
        role: role,
        createdAt: new Date(),
      });

      Alert.alert("Success", "Account created");
      // route based on role
      if (role === "farmer") router.push("/upload");
      else router.push("/explore");
    } catch (err: any) {
      Alert.alert("Signup error", err.message || String(err));
    }
  }

  async function handleLogin() {
    if (!email || !password) return Alert.alert("Missing", "Enter email and password");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // route after login — you can check role in users/{uid} and route accordingly
      router.push("/explore");
    } catch (err: any) {
      Alert.alert("Login error", err.message || String(err));
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{mode === "signup" ? "Create account" : "Login"}</Text>

      {mode === "signup" && (
        <>
          <TextInput placeholder="Full name" style={styles.input} value={name} onChangeText={setName} />
          <TextInput placeholder="Phone (+91...)" style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <View style={styles.roleRow}>
            <TouchableOpacity onPress={() => setRole("farmer")} style={[styles.roleBtn, role === "farmer" && styles.roleBtnActive]}>
              <Text style={role === "farmer" ? styles.roleTextActive : styles.roleText}>Farmer (sell)</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setRole("buyer")} style={[styles.roleBtn, role === "buyer" && styles.roleBtnActive]}>
              <Text style={role === "buyer" ? styles.roleTextActive : styles.roleText}>Buyer (buy)</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput placeholder="Password" style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />

      {mode === "signup" ? (
        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>Sign up</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity onPress={() => setMode(mode === "signup" ? "login" : "signup")} style={{ marginTop: 12 }}>
        <Text style={{ textAlign: "center" }}>{mode === "signup" ? "Have an account? Login" : "Create new account"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, flex: 1, justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 10, borderRadius: 8, marginBottom: 8 },
  button: { backgroundColor: "#2ebd7e", padding: 12, borderRadius: 8, alignItems: "center", marginTop: 8 },
  buttonText: { color: "#fff", fontWeight: "700" },
  roleRow: { flexDirection: "row", justifyContent: "center", marginBottom: 8 },
  roleBtn: { padding: 8, marginHorizontal: 8, borderWidth: 1, borderRadius: 6, borderColor: "#ccc" },
  roleBtnActive: { backgroundColor: "#2ebd7e", borderColor: "#2ebd7e" },
  roleText: { color: "#333" },
  roleTextActive: { color: "#fff", fontWeight: "700" },
});
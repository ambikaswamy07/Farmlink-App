// app/upload.tsx
import { useRouter } from "expo-router";
import { addDoc, collection, doc, getDoc, serverTimestamp } from "firebase/firestore";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { auth, db } from "./firebaseConfig";

export default function Upload() {
  const router = useRouter();
  const [cropName, setCropName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  async function handleUpload() {
    try {
      const user = auth.currentUser;
      if (!user) {
        Alert.alert("Not logged in", "Please login as a farmer first.");
        return;
      }

      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);
      const userData = userSnap.exists() ? userSnap.data() : null;

      if (!userData || userData.role !== "farmer") {
        Alert.alert("Not a farmer", "You must sign up as a farmer to upload crops.");
        return;
      }

      const cropObj = {
        cropName: cropName || "",
        price: price || "",
        quantity: quantity || "",
        image: "",
        farmer: userData.displayName ?? "",
        phone: userData.phone ?? "",
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, "crops"), cropObj);
      Alert.alert("Uploaded", "Crop uploaded successfully");
      router.push("/explore");
    } catch (err: any) {
      Alert.alert("Upload error", err.message || String(err));
    }
  }

  return (
    <View style={styles.container}>
      <TextInput placeholder="Crop name" style={styles.input} value={cropName} onChangeText={setCropName} />
      <TextInput placeholder="Price" style={styles.input} value={price} onChangeText={setPrice} keyboardType="numeric" />
      <TextInput placeholder="Quantity" style={styles.input} value={quantity} onChangeText={setQuantity} keyboardType="numeric" />
      <TouchableOpacity style={styles.button} onPress={handleUpload}>
        <Text style={styles.buttonText}>Upload Crop</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, justifyContent: "center" },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 10, borderRadius: 8, marginBottom: 8 },
  button: { backgroundColor: "#2ebd7e", padding: 12, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "700" },
});
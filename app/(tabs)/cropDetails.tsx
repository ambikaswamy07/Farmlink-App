// app/(tabs)/cropDetails.tsx
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
    Alert,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Params = {
  cropName?: string;
  price?: string;
  quantity?: string;
  image?: string;
  farmer?: string;
  phone?: string;
};

export default function CropDetails() {
  const router = useRouter();
  const params = useLocalSearchParams() as Params;

  const cropName = params.cropName ?? "";
  const price = params.price ?? "";
  const quantity = params.quantity ?? "";
  const farmer = params.farmer ?? "";
  const phone = params.phone ?? "";

  // Normalize phone for WhatsApp: remove non-digits, add country code if needed
  function formatPhoneForWhatsApp(p: string) {
    if (!p) return null;
    const digits = String(p).replace(/\D/g, "");
    if (!digits) return null;
    // If 10 digits assume India and add 91
    return digits.length === 10 ? "91" + digits : digits;
  }

  // Build message using concatenation (no backticks)
  function buildMessage() {
    return (
      "Hello " +
      (farmer || "") +
      ", I am interested in buying your " +
      (cropName || "") +
      " listed on Farmlink."
    );
  }

  async function handleContact() {
    const num = formatPhoneForWhatsApp(phone);
    if (!num) {
      Alert.alert("No Phone Number", "Farmer phone number is missing.");
      return;
    }

    const message = buildMessage();
    const url = "https://wa.me/" + num + "?text=" + encodeURIComponent(message);

    try {
      const canOpen = await Linking.canOpenURL(url);
      if (!canOpen) {
        Alert.alert("Error", "Cannot open WhatsApp on this device.");
        return;
      }
      await Linking.openURL(url);
    } catch (err) {
      console.error("openURL error:", err);
      Alert.alert("Error", "Failed to open WhatsApp.");
    }
  }

  function formatPrice(p: string) {
    if (!p) return "-";
    // Use unicode escape for rupee sign to avoid parser problems
    return "\u20B9" + p + " /kg";
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{cropName || "Unknown Crop"}</Text>

      <View style={styles.infoBox}>
        <Text style={styles.info}>Price: {formatPrice(price)}</Text>
        <Text style={styles.info}>
          Quantity: {quantity ? quantity + " kg" : "-"}
        </Text>
        <Text style={styles.info}>Farmer: {farmer || "-"}</Text>
        <Text style={styles.info}>Contact: {phone || "-"}</Text>
      </View>

      <TouchableOpacity style={styles.contactBtn} onPress={handleContact}>
        <Text style={styles.contactText}>Contact Farmer on WhatsApp</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "green",
    marginBottom: 12,
  },
  infoBox: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  info: { fontSize: 18, marginVertical: 6 },
  contactBtn: {
    backgroundColor: "#28a745",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  contactText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  backBtn: { backgroundColor: "#ddd", padding: 12, borderRadius: 12, alignItems: "center" },
  backText: { fontSize: 16 },
});
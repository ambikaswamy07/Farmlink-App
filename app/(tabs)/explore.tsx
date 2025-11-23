// app/(tabs)/explore.tsx
import { useRouter } from "expo-router";
import { collection, getDocs } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { db } from "../firebaseConfig"; // file is in app/(tabs) -> go up one level

type Crop = {
  id: string;
  cropName?: string;
  price?: string;
  quantity?: string;
  image?: string;
  farmer?: string;
  phone?: string;
};

export default function Explore() {
  const router = useRouter();
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCrops() {
      try {
        const q = await getDocs(collection(db, "crops"));
        const list: Crop[] = q.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
        setCrops(list);
      } catch (err) {
        console.error("Error loading crops", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCrops();
  }, []);

  function openDetails(crop: Crop) {
    // pass all values expected by cropDetails
    router.push({
      pathname: "/cropDetails",
      params: {
        cropName: crop.cropName ?? "",
        price: crop.price ?? "",
        quantity: crop.quantity ?? "",
        image: crop.image ?? "",
        farmer: crop.farmer ?? "",
        phone: crop.phone ?? "",
      },
    });
  }

  if (loading) return (
    <View style={styles.loadingContainer}><ActivityIndicator size="large" /></View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Farmer Marketplace</Text>

      {crops.length === 0 ? <Text style={{ textAlign: "center", marginTop: 20 }}>No crops listed yet.</Text> : null}

      {crops.map((c) => (
        <TouchableOpacity key={c.id} style={styles.card} onPress={() => openDetails(c)}>
          <Text style={styles.name}>{c.cropName ?? "Unnamed crop"}</Text>
          <Text style={styles.info}>Quantity: {c.quantity ?? "-" } kg</Text>
          <Text style={styles.info}>Price: {c.price ?? "-"} /kg</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  loadingContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "700", color: "green", textAlign: "center", marginBottom: 12 },
  card: { backgroundColor: "white", padding: 14, borderRadius: 12, marginBottom: 12, elevation: 2 },
  name: { fontSize: 18, fontWeight: "700", marginBottom: 6 },
  info: { fontSize: 16, color: "#333", marginBottom: 4 },
});
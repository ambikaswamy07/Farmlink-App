import * as Location from "expo-location";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function WeatherScreen() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const apiKey = "8f4180fc08aa0625a20eb13877aabce3"; // <-- paste your OpenWeather API key here

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission to access location was denied.");
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`
        );
        const data = await response.json();
        if (response.ok) {
          setWeather(data);
        } else {
          alert("Error fetching weather data");
        }
      } catch (error) {
        alert("Network error: " + error.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#34c759" />
        <Text style={styles.loadingText}>Fetching weather...</Text>
      </View>
    );
  }

  if (!weather) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Unable to load weather data.</Text>
      </View>
    );
  }

  const temp = weather.main?.temp;
  const condition = weather.weather[0]?.main;
  const city = weather.name;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌦 Weather Update</Text>
      <Text style={styles.city}>{city}</Text>

      <Image
         source={{
         uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`,
  }}
  style={styles.icon}
/>

      <Text style={styles.temp}>{Math.round(temp)}°C</Text>
      <Text style={styles.condition}>{condition}</Text>
      <Text style={styles.detail}>
        Humidity: {weather.main.humidity}% | Wind: {weather.wind.speed} m/s
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e0f7fa",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#00796b",
    marginBottom: 10,
  },
  city: {
    fontSize: 22,
    color: "#004d40",
    marginBottom: 5,
  },
  temp: {
    fontSize: 60,
    color: "#00796b",
    fontWeight: "bold",
  },
  condition: {
    fontSize: 24,
    color: "#004d40",
    marginVertical: 6,
  },
  detail: {
    fontSize: 16,
    color: "#00695c",
    marginTop: 10,
  },
  icon: {
    width: 100,
    height: 100,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 18,
    color: "#333",
  },
  errorText: {
    fontSize: 18,
    color: "red",
  },
});
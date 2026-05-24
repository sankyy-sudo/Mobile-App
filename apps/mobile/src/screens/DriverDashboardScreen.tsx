import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { startDriverBackgroundLocation } from "../services/location.service";

export function DriverDashboardScreen() {
  const [online, setOnline] = useState(false);
  const center = { latitude: 12.9716, longitude: 77.5946 };

  const toggleOnline = async () => {
    if (!online) await startDriverBackgroundLocation();
    setOnline((value) => !value);
  };

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={{ ...center, latitudeDelta: 0.08, longitudeDelta: 0.08 }}>
        <Marker coordinate={center} title="You" pinColor="#00B894" />
      </MapView>
      <View style={styles.panel}>
        <Text style={styles.heading}>Driver dashboard</Text>
        <View style={styles.metrics}>
          <View style={styles.metric}><Text style={styles.metricValue}>₹4,820</Text><Text>Earnings</Text></View>
          <View style={styles.metric}><Text style={styles.metricValue}>18</Text><Text>Trips</Text></View>
        </View>
        <Pressable style={[styles.button, online && styles.online]} onPress={toggleOnline}>
          <Text style={styles.buttonText}>{online ? "Go offline" : "Go online"}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  panel: { padding: 20, backgroundColor: "white", borderTopLeftRadius: 18, borderTopRightRadius: 18 },
  heading: { fontSize: 22, fontWeight: "800", color: "#121826" },
  metrics: { flexDirection: "row", gap: 12, marginTop: 16 },
  metric: { flex: 1, borderWidth: 1, borderColor: "#E0E4EA", borderRadius: 8, padding: 14 },
  metricValue: { fontSize: 22, fontWeight: "800" },
  button: { marginTop: 16, borderRadius: 8, backgroundColor: "#121826", padding: 16, alignItems: "center" },
  online: { backgroundColor: "#00B894" },
  buttonText: { color: "white", fontWeight: "800" }
});


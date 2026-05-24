import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";

export function RiderHomeScreen() {
  const [destination, setDestination] = useState("Indiranagar");
  const pickup = { latitude: 12.9716, longitude: 77.5946 };
  const drop = { latitude: 12.9784, longitude: 77.6408 };

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={{ ...pickup, latitudeDelta: 0.08, longitudeDelta: 0.08 }}>
        <Marker coordinate={pickup} title="Pickup" pinColor="#00B894" />
        <Marker coordinate={drop} title="Destination" pinColor="#FF6B5F" />
        <Polyline coordinates={[pickup, drop]} strokeColor="#121826" strokeWidth={5} />
      </MapView>
      <View style={styles.sheet}>
        <Text style={styles.heading}>Book your MoveX ride</Text>
        <TextInput style={styles.input} value="Current location" />
        <TextInput style={styles.input} value={destination} onChangeText={setDestination} />
        <View style={styles.row}>
          <Text style={styles.fare}>₹248</Text>
          <Text style={styles.meta}>AI ETA 18 min</Text>
        </View>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Request ride</Text>
        </Pressable>
        <Pressable style={styles.sos}>
          <Text style={styles.sosText}>SOS Emergency</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F8FB" },
  map: { flex: 1 },
  sheet: { padding: 20, backgroundColor: "white", borderTopLeftRadius: 18, borderTopRightRadius: 18 },
  heading: { fontSize: 22, fontWeight: "800", color: "#121826" },
  input: { marginTop: 12, borderWidth: 1, borderColor: "#E0E4EA", borderRadius: 8, padding: 14 },
  row: { marginTop: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  fare: { fontSize: 28, fontWeight: "800" },
  meta: { color: "#536173" },
  button: { marginTop: 16, borderRadius: 8, backgroundColor: "#121826", padding: 16, alignItems: "center" },
  buttonText: { color: "white", fontWeight: "800" },
  sos: { marginTop: 10, borderRadius: 8, backgroundColor: "#FF6B5F", padding: 14, alignItems: "center" },
  sosText: { color: "white", fontWeight: "800" }
});


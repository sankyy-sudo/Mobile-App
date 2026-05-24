import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useAuthStore } from "../store/auth.store";

export function AuthScreen() {
  const [phone, setPhone] = useState("+91");
  const setSession = useAuthStore((state) => state.setSession);

  const demoLogin = (role: "USER" | "DRIVER") => {
    setSession({
      accessToken: "demo-token",
      refreshToken: "demo-refresh",
      user: { id: "demo", name: "MoveX Demo", phone, role }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>MoveX</Text>
      <Text style={styles.title}>Ride smarter. Drive better.</Text>
      <TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.input} />
      <Pressable style={styles.primary} onPress={() => demoLogin("USER")}>
        <Text style={styles.primaryText}>Continue as rider</Text>
      </Pressable>
      <Pressable style={styles.secondary} onPress={() => demoLogin("DRIVER")}>
        <Text style={styles.secondaryText}>Driver mode</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#F7F8FB" },
  logo: { fontSize: 42, fontWeight: "800", color: "#121826" },
  title: { marginTop: 8, marginBottom: 32, fontSize: 18, color: "#536173" },
  input: { borderWidth: 1, borderColor: "#D9DEE8", borderRadius: 8, padding: 16, fontSize: 18, backgroundColor: "white" },
  primary: { marginTop: 16, borderRadius: 8, backgroundColor: "#121826", padding: 16, alignItems: "center" },
  primaryText: { color: "white", fontWeight: "700" },
  secondary: { marginTop: 12, borderRadius: 8, borderWidth: 1, borderColor: "#D9DEE8", padding: 16, alignItems: "center" },
  secondaryText: { color: "#121826", fontWeight: "700" }
});


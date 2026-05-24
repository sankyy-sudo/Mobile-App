import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthScreen } from "./src/screens/AuthScreen";
import { RiderHomeScreen } from "./src/screens/RiderHomeScreen";
import { DriverDashboardScreen } from "./src/screens/DriverDashboardScreen";
import { useAuthStore } from "./src/store/auth.store";

const Stack = createNativeStackNavigator();

export default function App() {
  const role = useAuthStore((state) => state.session?.user.role);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!role ? (
            <Stack.Screen name="Auth" component={AuthScreen} />
          ) : role === "DRIVER" ? (
            <Stack.Screen name="Driver" component={DriverDashboardScreen} />
          ) : (
            <Stack.Screen name="Rider" component={RiderHomeScreen} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}


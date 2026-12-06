import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AuthProvider } from "./src/presentation/contexts/AuthContext";
import { CartProvider } from "./src/presentation/contexts/CartContext";
import RootNavigator from "./src/presentation/navigation/RootNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <CartProvider>
          <NavigationContainer>
            <SafeAreaView style={{ flex: 1 }} edges={["top", "right", "left", "bottom"]}>
              <RootNavigator />
            </SafeAreaView>
          </NavigationContainer>
        </CartProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

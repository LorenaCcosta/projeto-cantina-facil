import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useCartState } from "../contexts/CartContext";
import { ROUTES } from "../navigation/routes";
import { COLORS } from "../theme/tokens";

const TAB_BAR_HEIGHT = 60;
const TAB_ROUTE_NAMES = new Set([
  ROUTES.TABS,
  ROUTES.HOME_TAB,
  ROUTES.SEARCH_TAB,
  ROUTES.WALLET_TAB,
  ROUTES.ORDERS_TAB,
  ROUTES.PROFILE_TAB,
]);

export default function FloatingCartButton() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const route = useRoute();
  const { count } = useCartState();

  const isInsideTabs = TAB_ROUTE_NAMES.has(route?.name);
  const bottom = insets.bottom + (isInsideTabs ? TAB_BAR_HEIGHT : 0) + 16;

  return (
    <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
      <TouchableOpacity
        onPress={() => navigation.navigate(ROUTES.CART)}
        activeOpacity={0.9}
        style={[styles.fab, { bottom }]}
        accessibilityRole="button"
        accessibilityLabel="Abrir carrinho"
      >
        <Ionicons name="cart" size={30} color="#fff" />
        {count > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeTxt}>{count}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 16,
    backgroundColor: COLORS.primaryAlt,
    borderRadius: 50,
    height: 56,
    width: 56,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.danger,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeTxt: { color: "#fff", fontSize: 11, fontWeight: "700" },
});

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import {
  DEFAULT_ORDER_STATUS_CONFIG,
  ORDER_STATUS_CONFIG,
} from "../../domain/constants/orders";
import { FONT_SIZES, RADII } from "../theme/tokens";

export default function StatusBadge({ status }) {
  const { label, bg, color } =
    ORDER_STATUS_CONFIG[status] || DEFAULT_ORDER_STATUS_CONFIG;

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.pill,
  },
  text: {
    fontSize: FONT_SIZES.xs,
    fontWeight: "800",
  },
});

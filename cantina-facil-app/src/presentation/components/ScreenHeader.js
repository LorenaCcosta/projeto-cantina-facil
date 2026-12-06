import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS, FONT_SIZES, SPACING } from "../theme/tokens";
import BackButton from "./BackButton";

export default function ScreenHeader({
  title,
  onBack,
  rightElement = null,
  showBorder = true,
}) {
  return (
    <View style={[styles.header, showBorder && styles.border]}>
      {onBack ? (
        <BackButton onPress={onBack} size={22} />
      ) : (
        <View style={styles.placeholder} />
      )}
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      {rightElement || <View style={styles.placeholder} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 56,
    paddingHorizontal: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.background,
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: "800",
    color: COLORS.textPrimary,
  },
  placeholder: {
    width: 22,
  },
});

import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { RADII } from "../theme/tokens";

export default function NotificationCard({
  titulo,
  descricao,
  quando,
  iconSource,
  bg = "#FFE7A2",
}) {
  return (
    <View style={styles.row} pointerEvents="none">
      <View style={[styles.iconBox, { backgroundColor: bg }]}>
        <Image source={iconSource} style={styles.icon} />
      </View>

      <View style={styles.content}>
        <View style={styles.topLine}>
          <Text numberOfLines={1} style={styles.title}>
            {titulo}
          </Text>
          <Text style={styles.time}>{quando}</Text>
        </View>
        <Text numberOfLines={1} style={styles.desc}>
          {descricao}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    backgroundColor: "#FFF3D2",
    borderRadius: RADII.sm,
    padding: 10,
    paddingRight: 12,
    alignItems: "center",
    marginBottom: 8,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: RADII.sm,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  icon: {
    width: 28,
    height: 28,
    resizeMode: "contain",
  },
  content: {
    flex: 1,
  },
  topLine: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    flex: 1,
    fontWeight: "700",
    fontSize: 14,
    color: "#1A1A1A",
  },
  time: {
    marginLeft: 8,
    color: "#6B6B6B",
    fontWeight: "700",
    fontSize: 12,
  },
  desc: {
    color: "#2F2F2F",
    marginTop: 4,
    fontSize: 13,
  },
});

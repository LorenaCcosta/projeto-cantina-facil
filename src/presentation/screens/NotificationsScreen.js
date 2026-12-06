import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import NotificationCard from "../components/NotificationCard";
import ScreenHeader from "../components/ScreenHeader";
import { COLORS, SPACING } from "../theme/tokens";

const ICON_CART = require("../../../assets/Carrinho_notificacao.png");
const ICON_CONGRATS = require("../../../assets/Confete_notificacao.png");

const NOTIFICATIONS_DATA = [
  {
    id: "1",
    titulo: "Faça seu primeiro pedido no App!",
    descricao: "É Rápido e fácil",
    quando: "Agora",
    icon: ICON_CART,
    bg: "#FFA600",
  },
  {
    id: "2",
    titulo: "Parabéns sua conta foi criada",
    descricao: "Agora é só fazer o seu primeiro pedido!",
    quando: "1d",
    icon: ICON_CONGRATS,
    bg: "#FFD900",
  },
];

export default function NotificationsScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Notificações"
        onBack={() => navigation.goBack()}
        showBorder={false}
      />

      <FlatList
        data={NOTIFICATIONS_DATA}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <NotificationCard
            titulo={item.titulo}
            descricao={item.descricao}
            quando={item.quando}
            iconSource={item.icon}
            bg={item.bg}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    padding: SPACING.xl,
  },
});

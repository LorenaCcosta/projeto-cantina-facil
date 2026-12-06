import { useState } from "react";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { orderRepository } from "../../data/container";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import { ROUTES } from "../navigation/routes";

export function useCheckout() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const { items, total, clear } = useCart();

  const [selectedMethod, setSelectedMethod] = useState("wallet");
  const [submitting, setSubmitting] = useState(false);

  async function finalizeOrder() {
    if (submitting) return;

    if (!items || items.length === 0) {
      Alert.alert("Carrinho vazio", "Adicione itens antes de finalizar.");
      return;
    }

    if (!user) {
      Alert.alert("Faça login", "Você precisa estar logado para finalizar o pedido.");
      navigation.reset({ index: 0, routes: [{ name: ROUTES.LOGIN }] });
      return;
    }

    try {
      setSubmitting(true);
      await orderRepository.createOrder({
        userId: user.uid,
        items,
        total,
        paymentMethod: selectedMethod,
      });
      clear();
      navigation.navigate(ROUTES.TABS, { screen: ROUTES.ORDERS_TAB });
    } catch {
      Alert.alert("Erro", "Não foi possível finalizar o pedido agora.");
    } finally {
      setSubmitting(false);
    }
  }

  return {
    selectedMethod,
    setSelectedMethod,
    submitting,
    finalizeOrder,
  };
}

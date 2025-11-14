import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import { auth, db } from "../../firebase/firebaseConfig"; // <-- usa seu arquivo
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useCart } from "../components/CartContext";

const ORANGE = "#FF8C00";
const BORDER = "#F5A960";

const Radio = ({ selected }) => (
  <Ionicons
    name={selected ? "radio-button-on" : "radio-button-off"}
    size={22}
    color={selected ? ORANGE : "#bbb"}
  />
);

export default function PaymentScreen() {
  const navigation = useNavigation();
  const { items, total, clear } = useCart();

  const [selected, setSelected] = useState("wallet"); // wallet | pix | money | card
  const [submitting, setSubmitting] = useState(false);

  async function handleFinalize() {
    if (submitting) return;
    if (!items || items.length === 0) {
      Alert.alert("Carrinho vazio", "Adicione itens antes de finalizar.");
      return;
    }

    const user = auth.currentUser;
    if (!user) {
      Alert.alert("Faça login", "Você precisa estar logado para finalizar o pedido.");
      navigation.reset({ index: 0, routes: [{ name: "Login" }] });
      return;
    }

    try {
      setSubmitting(true);

      // Monta os itens do pedido (leve, só o essencial)
      const orderItems = items.map((it) => ({
        id: it.id,
        nome: it.nome,
        preco: Number(it.preco) || 0,
        qtd: Number(it.qtd) || 0,
        imagemUrl: it.imagemUrl || null,
      }));

      const payload = {
        userId: user.uid,
        status: "em_andamento",            // status inicial
        total: Number(total || 0),
        paymentMethod: selected,           // wallet | pix | money | card
        createdAt: serverTimestamp(),      // para ordenar no Firestore
        items: orderItems,
      };

      // Salva no Firestore
      const ref = await addDoc(collection(db, "pedidos"), payload);

      // Limpa o carrinho após criar o pedido
      clear();

      // (Opcional) feedback
      // Alert.alert("Pedido criado!", `Código: #${String(ref.id).slice(0,6).toUpperCase()}`);

      // Vai para a aba Pedidos (abre a tela de pedidos)
      navigation.navigate("Tabs", { screen: "Pedidos" });
    } catch (e) {
      console.error("Erro ao finalizar pedido:", e);
      Alert.alert("Erro", "Não foi possível finalizar o pedido agora.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={s.container}>
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#000" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Pagamento</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
        <Text style={s.sectionTitle}>Método de pagamento</Text>

        {/* Dinheiro na carteira (valor fixo) */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setSelected("wallet")}
          style={[
            s.box,
            selected === "wallet" && { borderColor: ORANGE }
          ]}
        >
          <View style={s.boxLeft}>
            <View style={s.iconWrap}>
              <Ionicons name="wallet-outline" size={20} color="#111" />
            </View>
            <View>
              <Text style={s.boxTitle}>Dinheiro na carteira</Text>
              <Text style={s.boxSubtitle}>R$ 68,00</Text>
            </View>
          </View>
          <Radio selected={selected === "wallet"} />
        </TouchableOpacity>

        {/* Opções fixas - Pix, Dinheiro, Cartão */}
        <TouchableOpacity style={s.optRow} onPress={() => setSelected("pix")} activeOpacity={0.8}>
          <View style={s.rowLeft}>
            <View style={s.pixBadge} />
            <Text style={s.rowText}>Pix</Text>
          </View>
          <Radio selected={selected === "pix"} />
        </TouchableOpacity>

        <TouchableOpacity style={s.optRow} onPress={() => setSelected("money")} activeOpacity={0.8}>
          <View style={s.rowLeft}>
            <Ionicons name="cash-outline" size={18} color="#111" />
            <Text style={s.rowText}>Dinheiro</Text>
          </View>
          <Radio selected={selected === "money"} />
        </TouchableOpacity>

        <TouchableOpacity style={s.optRow} onPress={() => setSelected("card")} activeOpacity={0.8}>
          <View style={s.rowLeft}>
            <Ionicons name="card-outline" size={18} color="#111" />
            <Text style={s.rowText}>Cartão</Text>
          </View>
          <Radio selected={selected === "card"} />
        </TouchableOpacity>
      </ScrollView>

      {/* Botão Finalizar */}
      <View style={s.footer}>
        <TouchableOpacity
          style={[s.finalBtn, submitting && { opacity: 0.6 }]}
          onPress={handleFinalize}
          disabled={submitting}
        >
          <Text style={s.finalText}>{submitting ? "Finalizando..." : "Finalizar"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: { fontSize: 18, fontWeight: "700" },

  sectionTitle: { fontSize: 14, fontWeight: "600", marginBottom: 10 },

  box: {
    height: 72,
    borderRadius: 10,
    borderWidth: 1.4,
    borderColor: BORDER,
    paddingHorizontal: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  boxLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  iconWrap: {
    width: 32, height: 32, borderRadius: 8,
    alignItems: "center", justifyContent: "center",
    backgroundColor: "#F9F3EA",
  },
  boxTitle: { fontSize: 14, fontWeight: "700", color: "#111" },
  boxSubtitle: { fontSize: 14, color: "#111", marginTop: 2 },

  optRow: {
    height: 56,
    borderWidth: 1.4,
    borderColor: BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  rowText: { fontSize: 14, fontWeight: "600", color: "#111" },

  pixBadge: {
    width: 22, height: 22, borderRadius: 4,
    backgroundColor: "#00C4B4",
  },

  footer: {
    position: "absolute",
    left: 0, right: 0, bottom: 0,
    padding: 16,
    backgroundColor: "#fff",
  },
  finalBtn: {
    height: 48, borderRadius: 12,
    alignItems: "center", justifyContent: "center",
    backgroundColor: ORANGE,
  },
  finalText: { color: "#fff", fontSize: 16, fontWeight: "800" },
});

import React, { useEffect, useMemo, useState } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, FlatList, Image, ActivityIndicator, Alert
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig"; // usa seu arquivo
import { useCart } from "../components/CartContext";

const ORANGE = "#FF8C00";
const BORDER = "#F5A960";

export default function OrderDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { orderId } = route.params || {};

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const { addItem } = useCart();

  useEffect(() => {
    if (!orderId) return;
    const ref = doc(db, "pedidos", orderId);
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          setOrder({ id: snap.id, ...snap.data() });
        } else {
          setOrder(null);
        }
        setLoading(false);
      },
      (err) => {
        console.error("Erro ao ler pedido:", err);
        setLoading(false);
      }
    );
    return () => unsub();
  }, [orderId]);

  const fmtMoney = (v) =>
    Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const fmtDate = (ts) => {
    try {
      if (!ts) return "-";
      const d = ts.toDate ? ts.toDate() : new Date(ts);
      return d.toLocaleString("pt-BR");
    } catch {
      return "-";
    }
  };

  const paymentLabel = useMemo(() => {
    switch (order?.paymentMethod) {
      case "wallet": return "Carteira";
      case "pix": return "Pix";
      case "money": return "Dinheiro";
      case "card": return "Cartão";
      default: return "—";
    }
  }, [order?.paymentMethod]);

  function StatusBadge({ status }) {
    let label = "Desconhecido";
    let bg = "#EEE";
    let color = "#333";

    switch (status) {
      case "em_andamento": label = "Em andamento"; bg = "#FFF1D6"; color = "#9A5A00"; break;
      case "concluido":    label = "Concluído";    bg = "#DFF5E5"; color = "#0E7A3D"; break;
      case "cancelado":    label = "Cancelado";    bg = "#FFE1E1"; color = "#A30000"; break;
    }
    return (
      <View style={[styles.badge, { backgroundColor: bg }]}>
        <Text style={[styles.badgeText, { color }]}>{label}</Text>
      </View>
    );
  }

  function handleReorder() {
    if (!order?.items?.length) return;
    order.items.forEach((it) => {
      // reconstrói um produto mínimo para o carrinho
      addItem(
        {
          id: it.id,
          nome: it.nome,
          preco: it.preco,
          imagemUrl: it.imagemUrl || null,
          descricao: it.descricao || "",
          categoria: it.categoria || "",
        },
        Number(it.qtd || 1)
      );
    });
    Alert.alert("Itens adicionados", "Os itens deste pedido foram adicionados ao carrinho.");
    navigation.navigate("Carrinho"); // ou Tabs->Home->Carrinho, se preferir
  }

  const renderItem = ({ item }) => {
    const subtotal = (Number(item.preco) || 0) * (Number(item.qtd) || 0);
    return (
      <View style={styles.itemRow}>
        <Image source={{ uri: item.imagemUrl }} style={styles.itemImg} />
        <View style={{ flex: 1 }}>
          <Text style={styles.itemName} numberOfLines={1}>{item.nome}</Text>
          <Text style={styles.itemDesc}>{Number(item.qtd)} × {fmtMoney(item.preco)}</Text>
        </View>
        <Text style={styles.itemSubtotal}>{fmtMoney(subtotal)}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { alignItems: "center", justifyContent: "center" }]}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8, color: "#666" }}>Carregando pedido…</Text>
      </View>
    );
  }

  if (!order) {
    return (
      <View style={[styles.container, { alignItems: "center", justifyContent: "center", padding: 16 }]}>
        <Text style={{ color: "#666", textAlign: "center" }}>
          Pedido não encontrado ou removido.
        </Text>
        <TouchableOpacity style={[styles.finalBtn, { marginTop: 16 }]} onPress={() => navigation.goBack()}>
          <Text style={styles.finalText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhe do Pedido</Text>
        <View style={{ width: 22 }} />
      </View>

      {/* Topo com id, status, data */}
      <View style={styles.topCard}>
        <View style={styles.rowSpace}>
          <Text style={styles.orderId}>#{String(order.id).slice(0, 6).toUpperCase()}</Text>
          <StatusBadge status={order.status} />
        </View>
        <Text style={styles.subtle}>Data: <Text style={styles.strong}>{fmtDate(order.createdAt)}</Text></Text>
        <Text style={styles.subtle}>Pagamento: <Text style={styles.strong}>{paymentLabel}</Text></Text>
      </View>

      {/* Lista de itens */}
      <FlatList
        data={order.items || []}
        keyExtractor={(_, idx) => `${order.id}-${idx}`}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 120 }}
        ListHeaderComponent={<Text style={styles.sectionTitle}>Itens</Text>}
        ListFooterComponent={
          <View style={styles.totalBox}>
            <View style={styles.rowSpace}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{fmtMoney(order.total)}</Text>
            </View>
          </View>
        }
      />

      {/* Rodapé: Repetir pedido */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.finalBtn} onPress={handleReorder}>
          <Text style={styles.finalText}>Repetir pedido</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    height: 56, paddingHorizontal: 16,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    borderBottomWidth: 1, borderBottomColor: "#eee",
  },
  headerTitle: { fontSize: 18, fontWeight: "800", color: "#111" },

  topCard: {
    margin: 16, borderRadius: 12, borderWidth: 1.4, borderColor: BORDER,
    padding: 14, gap: 6,
  },
  rowSpace: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  orderId: { fontSize: 16, fontWeight: "900", color: "#111" },
  subtle: { fontSize: 13, color: "#666" },
  strong: { fontWeight: "800", color: "#111" },

  sectionTitle: { fontSize: 14, fontWeight: "700", marginHorizontal: 16, marginBottom: 8, color: "#111" },

  itemRow: {
    flexDirection: "row", alignItems: "center", gap: 10,
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#f3f3f3",
  },
  itemImg: { width: 52, height: 52, borderRadius: 10, backgroundColor: "#eee" },
  itemName: { fontSize: 14, fontWeight: "800", color: "#111" },
  itemDesc: { fontSize: 12, color: "#666", marginTop: 2 },
  itemSubtotal: { fontSize: 13, fontWeight: "800", color: "#111" },

  totalBox: { marginTop: 12, paddingVertical: 8, borderTopWidth: 1, borderTopColor: "#eee" },
  totalLabel: { fontSize: 14, fontWeight: "900", color: "#111" },
  totalValue: { fontSize: 18, fontWeight: "900", color: "#111" },

  footer: {
    position: "absolute", left: 0, right: 0, bottom: 0,
    padding: 16, backgroundColor: "#fff", borderTopWidth: 1, borderTopColor: "#eee"
  },
  finalBtn: {
    height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center",
    backgroundColor: ORANGE,
  },
  finalText: { color: "#fff", fontSize: 16, fontWeight: "800" },

  badge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  badgeText: { fontSize: 12, fontWeight: "800" },
});

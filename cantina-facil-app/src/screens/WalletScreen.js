import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import SetaVoltar from "../components/SetaVoltar";

const ORANGE = "#FF8C00";
const BORDER = "#F5A960";

export default function WalletScreen() {
  const navigation = useNavigation();

  return (
    <View style={s.container}>
      <View style={s.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#000" />
          </TouchableOpacity>
          <Text style={s.headerTitle}>Carteira</Text>
          <View style={{ width: 22 }} />
        </View>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>

        <View style={s.balanceCard}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <View style={s.balanceIcon}>
              <Ionicons name="wallet-outline" size={18} color="#111" />
            </View>
            <Text style={s.balanceLabel}>Saldo disponível</Text>
          </View>
          <Text style={s.balanceValue}>R$ 68,00</Text>
        </View>

        {/* Como carregar saldo */}
        <Text style={s.sectionTitle}>Adicionar saldo</Text>

        <TouchableOpacity style={s.optionRow} activeOpacity={0.9}>
          <View style={s.rowLeft}>
            <View style={s.pixBadge} />
            <Text style={s.rowText}>Pix (instantâneo)</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#bbb" />
        </TouchableOpacity>

        <TouchableOpacity style={s.optionRow} activeOpacity={0.9}>
          <View style={s.rowLeft}>
            <Ionicons name="card-outline" size={18} color="#111" />
            <Text style={s.rowText}>Cartão de crédito</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#bbb" />
        </TouchableOpacity>

        <TouchableOpacity style={s.optionRow} activeOpacity={0.9}>
          <View style={s.rowLeft}>
            <Ionicons name="cash-outline" size={18} color="#111" />
            <Text style={s.rowText}>Dinheiro (ponto físico)</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#bbb" />
        </TouchableOpacity>

        {/* Valores rápidos (somente visual) */}
        <Text style={[s.sectionTitle, { marginTop: 16 }]}>Valores rápidos</Text>
        <View style={s.quickGrid}>
          {["R$ 10", "R$ 20", "R$ 30", "R$ 50", "R$ 100", "Outro"].map(
            (t, idx) => (
              <TouchableOpacity
                key={idx}
                style={s.quickItem}
                activeOpacity={0.9}
              >
                <Text style={s.quickText}>{t}</Text>
              </TouchableOpacity>
            )
          )}
        </View>

        {/* Histórico (placeholders) */}
        <Text style={[s.sectionTitle, { marginTop: 16 }]}>Movimentações</Text>
        <View style={s.historyRow}>
          <View style={s.historyLeft}>
            <View style={s.historyDot} />
            <Text style={s.historyTitle}>Carga via Pix</Text>
          </View>
          <Text style={s.historyValue}>+ R$ 20,00</Text>
        </View>
        <View style={s.historyRow}>
          <View style={s.historyLeft}>
            <View style={[s.historyDot, { backgroundColor: "#FFCAB0" }]} />
            <Text style={s.historyTitle}>Pagamento pedido #1243</Text>
          </View>
          <Text style={[s.historyValue, { color: "#C03" }]}>− R$ 15,00</Text>
        </View>
      </ScrollView>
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
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    left: 146,
    top: -24,
  },

  balanceCard: {
    height: 92,
    borderRadius: 12,
    borderWidth: 1.4,
    borderColor: BORDER,
    padding: 14,
    justifyContent: "space-between",
  },
  balanceIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: "#F9F3EA",
    alignItems: "center",
    justifyContent: "center",
  },
  balanceLabel: { fontSize: 14, fontWeight: "700", color: "#111" },
  balanceValue: { fontSize: 24, fontWeight: "900", color: "#111" },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginVertical: 10,
    color: "#111",
  },

  optionRow: {
    height: 56,
    borderWidth: 1.4,
    borderColor: BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  rowText: { fontSize: 14, fontWeight: "600", color: "#111" },

  pixBadge: {
    width: 22,
    height: 22,
    borderRadius: 4,
    backgroundColor: "#00C4B4",
  },

  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  quickItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1.4,
    borderColor: BORDER,
  },
  quickText: { fontWeight: "800", color: "#111" },

  historyRow: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#f4f4f4",
  },
  historyLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  historyDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#B5F3D6",
  },
  historyTitle: { fontSize: 14, fontWeight: "600", color: "#111" },
  historyValue: { fontSize: 14, fontWeight: "800", color: "#0A0" },

  header: {
    height: 56,
    paddingHorizontal: 16,
    alignItems: "center",
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    justifyContent: "space-between",
  },
  headerTitle: { fontSize: 18, fontWeight: "800", color: "#111" },
});

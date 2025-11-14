// src/screens/OrdersScreen.js
import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import { auth, db } from "../../firebase/firebaseConfig"; // ajuste o caminho se precisar
import { onAuthStateChanged } from "firebase/auth";
import {
  onSnapshot,
  collection,
  query,
  where,
  orderBy,
} from "firebase/firestore";

const ORANGE = "#FF8C00";
const BORDER = "#F5A960";

const STATUS_OPTIONS = [
  { key: "all", label: "Todos" },
  { key: "em_andamento", label: "Em andamento" },
  { key: "concluido", label: "Concluídos" },
  { key: "cancelado", label: "Cancelados" },
];

export default function OrdersScreen() {
  const navigation = useNavigation();

  const [uid, setUid] = useState(null);
  const [authReady, setAuthReady] = useState(false); // <- saber quando o onAuthStateChanged respondeu
  const [status, setStatus] = useState("all");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true); // <- carregando pedidos

  // 1) Aguarda restaurar usuário
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setUid(user?.uid || null);
      setAuthReady(true); // já sabemos se tem ou não usuário
    });
    return unsubAuth;
  }, []);

  // 2) Listener dos pedidos com fallback sem índice
  useEffect(() => {
    if (!authReady) return; // espera saber o estado do auth

    if (!uid) {
      setOrders([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    // Tenta com índice: where(userId) + orderBy(createdAt desc)
    const qWithOrder = query(
      collection(db, "pedidos"),
      where("userId", "==", uid),
      orderBy("createdAt", "desc")
    );

    let unsubscribe = onSnapshot(
      qWithOrder,
      (snap) => {
        const arr = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setOrders(arr);
        setLoading(false);
      },
      (err) => {
        // Fallback se for erro de índice (failed-precondition)
        if (err?.code === "failed-precondition") {
          unsubscribe && unsubscribe();

          const qNoOrder = query(
            collection(db, "pedidos"),
            where("userId", "==", uid)
          );

          unsubscribe = onSnapshot(
            qNoOrder,
            (snap2) => {
              const arr2 = snap2.docs.map((d) => ({ id: d.id, ...d.data() }));
              // ordena no cliente por createdAt desc
              arr2.sort((a, b) => {
                const ta = a.createdAt?.toMillis?.() ?? 0;
                const tb = b.createdAt?.toMillis?.() ?? 0;
                return tb - ta;
              });
              setOrders(arr2);
              setLoading(false);
            },
            (err2) => {
              console.error("Erro no fallback de pedidos:", err2);
              setLoading(false);
            }
          );
        } else {
          console.error("Erro ao ouvir pedidos:", err);
          setLoading(false);
        }
      }
    );

    return () => unsubscribe && unsubscribe();
  }, [authReady, uid]);

  const filtered = useMemo(() => {
    if (status === "all") return orders;
    return orders.filter((o) => o.status === status);
  }, [orders, status]);

  const fmtMoney = (v) =>
    Number(v || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  const fmtDate = (ts) => {
    try {
      if (!ts) return "-";
      const d = ts.toDate ? ts.toDate() : new Date(ts);
      return d.toLocaleString("pt-BR");
    } catch {
      return "-";
    }
  };

  // 🔄 Loading UI unificada
  if (!authReady || loading) {
    return (
      <View style={s.center}>
        <ActivityIndicator size="large" color={ORANGE} />
        <Text style={{ marginTop: 8, color: "#666" }}>Carregando…</Text>
      </View>
    );
  }

  const renderOrder = ({ item }) => (
    <View style={s.card}>
      <View style={s.cardHeader}>
        <Text style={s.orderId}>
          #{String(item.id).slice(0, 6).toUpperCase()}
        </Text>
        <StatusBadge status={item.status} />
      </View>

      <View style={{ gap: 6, marginTop: 6 }}>
        <Text style={s.subtle}>
          Data: <Text style={s.strong}>{fmtDate(item.createdAt)}</Text>
        </Text>
        <Text style={s.subtle}>
          Total: <Text style={s.strong}>{fmtMoney(item.total)}</Text>
        </Text>
      </View>

      {!!item.items?.length && (
        <View style={{ marginTop: 10 }}>
          {item.items.slice(0, 3).map((it, idx) => (
            <Text key={idx} style={s.itemLine}>
              {it.qtd}× {it.nome}
            </Text>
          ))}
          {item.items.length > 3 && (
            <Text style={s.more}>+ {item.items.length - 3} itens</Text>
          )}
        </View>
      )}

      <View style={s.cardFooter}>
        <TouchableOpacity
          style={s.actionBtn}
          activeOpacity={0.9}
          onPress={() =>
            navigation.navigate("OrderDetails", { orderId: item.id })
          }
        >
          <Ionicons name="document-text-outline" size={16} color="#111" />
          <Text style={s.actionText}>Detalhes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[s.actionBtn, { opacity: 0.6 }]}
          activeOpacity={0.9}
        >
          <Ionicons name="refresh-outline" size={16} color="#111" />
          <Text style={s.actionText}>Repetir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={s.container}>
      <View style={s.tabs}>
        {STATUS_OPTIONS.map((opt) => {
          const active = status === opt.key;
          return (
            <TouchableOpacity
              key={opt.key}
              onPress={() => setStatus(opt.key)}
              style={[s.tab, active && s.tabActive]}
            >
              <Text style={[s.tabText, active && s.tabTextActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(o) => o.id}
        renderItem={renderOrder}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        ListEmptyComponent={
          <Text style={s.empty}>
            {uid
              ? "Nenhum pedido encontrado."
              : "Faça login para ver seus pedidos."}
          </Text>
        }
      />
    </View>
  );
}

function StatusBadge({ status }) {
  let label = "Desconhecido";
  let bg = "#EEE";
  let color = "#333";

  switch (status) {
    case "em_andamento":
      label = "Em andamento";
      bg = "#FFF1D6";
      color = "#9A5A00";
      break;
    case "concluido":
      label = "Concluído";
      bg = "#DFF5E5";
      color = "#0E7A3D";
      break;
    case "cancelado":
      label = "Cancelado";
      bg = "#FFE1E1";
      color = "#A30000";
      break;
  }
  return (
    <View style={[badgeStyles.badge, { backgroundColor: bg }]}>
      <Text style={[badgeStyles.text, { color }]}>{label}</Text>
    </View>
  );
}

const badgeStyles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  text: { fontSize: 12, fontWeight: "800" },
});

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },

  tabs: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 20,
  },
  tab: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1.2,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
  },
  tabActive: { backgroundColor: "#FFF4EB", borderColor: ORANGE },
  tabText: { fontSize: 12, fontWeight: "700", color: "#333" },
  tabTextActive: { color: "#111" },

  card: {
    borderWidth: 1.4,
    borderColor: BORDER,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderId: { fontSize: 14, fontWeight: "900", color: "#111" },
  subtle: { fontSize: 13, color: "#666" },
  strong: { fontWeight: "800", color: "#111" },
  itemLine: { fontSize: 13, color: "#333" },
  more: { fontSize: 12, color: "#777", marginTop: 4 },
  cardFooter: { marginTop: 12, flexDirection: "row", gap: 10 },
  actionBtn: {
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1.2,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  actionText: { fontWeight: "800", color: "#111" },
  empty: { textAlign: "center", color: "#666", marginTop: 24 },
});

// src/screens/SearchScreen.js
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAt,
  endAt,
  where,
} from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../components/CartContext";

const ORANGE = "#FF8C00";
const BORDER = "#F5A960";

function norm(str = "") {
  return String(str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}
function matches(prod, text) {
  const n = norm(prod.nome || "");
  const d = norm(prod.descricao || "");
  return n.includes(text) || d.includes(text);
}

export default function SearchScreen() {
  const navigation = useNavigation();
  const { addItem } = useCart();

  const [q, setQ] = useState("");
  const [category, setCategory] = useState("todas");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const debounceRef = useRef();

  const trimmed = norm(q.trim());

  useEffect(() => {
    clearTimeout(debounceRef.current);
    setErrMsg("");
    if (trimmed.length === 0) {
      setResults([]);
      return;
    }
    debounceRef.current = setTimeout(() => {
      searchProducts(trimmed, category).catch(() => {});
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [trimmed, category]);

  async function searchProducts(text, cat) {
    setLoading(true);
    setErrMsg("");
    try {
      const colRef = collection(db, "produtos");

      // TENTATIVA A (ideal): nomeLower + prefixo + filtro cliente para substring
      try {
        const consA = [];
        if (cat !== "todas") consA.push(where("categoria", "==", cat));
        consA.push(orderBy("nomeLower"));
        consA.push(startAt(text));
        consA.push(endAt(text + "\uf8ff"));
        consA.push(limit(50));

        const snapA = await getDocs(query(colRef, ...consA));
        let arrA = snapA.docs.map((d) => ({ id: d.id, ...d.data() }));

        arrA = arrA.filter((p) => matches(p, text));
        arrA.sort((a, b) => {
          const an = norm(a.nome || "");
          const bn = norm(b.nome || "");
          const aStarts = an.startsWith(text) ? 0 : 1;
          const bStarts = bn.startsWith(text) ? 0 : 1;
          if (aStarts !== bStarts) return aStarts - bStarts;
          return an.localeCompare(bn);
        });

        setResults(arrA);
        if (arrA.length) return;
      } catch (eA) {
        console.warn("Busca A (nomeLower) falhou:", eA?.message);
      }

      // TENTATIVA B: orderBy("nome") + filtro cliente (pode exigir índice com categoria)
      try {
        const consB = [];
        if (cat !== "todas") consB.push(where("categoria", "==", cat));
        consB.push(orderBy("nome"));
        consB.push(limit(80));

        const snapB = await getDocs(query(colRef, ...consB));
        let arrB = snapB.docs.map((d) => ({ id: d.id, ...d.data() }));
        arrB = arrB.filter((p) => matches(p, text));
        arrB.sort((a, b) => norm(a.nome).localeCompare(norm(b.nome)));
        setResults(arrB);
        if (arrB.length) return;
      } catch (eB) {
        console.warn("Busca B (nome) falhou:", eB?.message);
      }

      // TENTATIVA C: sem orderBy (não precisa de índice), filtra no cliente
      try {
        const baseQ =
          cat !== "todas"
            ? query(colRef, where("categoria", "==", cat), limit(100))
            : query(colRef, limit(100));

        const snapC = await getDocs(baseQ);
        let arrC = snapC.docs.map((d) => ({ id: d.id, ...d.data() }));
        arrC = arrC.filter((p) => matches(p, text));
        arrC.sort((a, b) => norm(a.nome).localeCompare(norm(b.nome)));
        setResults(arrC);

        if (arrC.length === 0) {
          setErrMsg(
            "Nada encontrado. Verifique os campos 'nome' e 'categoria' dos produtos."
          );
        }
      } catch (eC) {
        console.error("Busca C falhou:", eC);
        setResults([]);
        setErrMsg("Erro ao buscar produtos.");
      }
    } finally {
      setLoading(false);
    }
  }

  // Navegação para detalhe aninhado (Tabs -> Início -> DetalheProduto)
  const goToDetails = (produto) => {
    Keyboard.dismiss();
    navigation.navigate("Tabs", {
      screen: "Início",
      params: { screen: "DetalheProduto", params: { produto } },
    });
  };

  const renderItem = ({ item }) => {
    const price = Number(item.preco) || 0;
    return (
      <TouchableOpacity
        onPress={() => goToDetails(item)}
        style={s.itemRow}
        activeOpacity={0.9}
      >
        <Image source={{ uri: item.imagemUrl }} style={s.itemImg} />
        <View style={{ flex: 1, marginRight: 8 }}>
          <Text style={s.itemName} numberOfLines={1}>
            {item.nome}
          </Text>
          {!!item.descricao && (
            <Text style={s.itemDesc} numberOfLines={2}>
              {item.descricao}
            </Text>
          )}
          <Text style={s.itemPrice}>
            {price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </Text>
        </View>
        <TouchableOpacity
          style={s.addBtn}
          onPress={() => addItem(item, 1)}
          activeOpacity={0.9}
        >
          <Ionicons name="add" size={18} color="#fff" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  const categories = useMemo(
    () => ["todas", "Lanches", "Bebidas", "Salgados", "Doces"],
    []
  );

  return (
    <View style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#000" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Busca</Text>
        <View style={{ width: 22 }} />
      </View>
      <View style={s.searchBar}>
        <Ionicons name="search" size={18} color="#666" />
        <TextInput
          placeholder="Buscar produtos..."
          value={q}
          onChangeText={setQ}
          style={s.input}
          returnKeyType="search"
          onSubmitEditing={() => searchProducts(trimmed, category)}
        />
        {q.length > 0 && (
          <TouchableOpacity onPress={() => setQ("")}>
            <Ionicons name="close-circle" size={18} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      <View style={s.chips}>
        {categories.map((c) => {
          const active = category === c;
          return (
            <TouchableOpacity
              key={c}
              onPress={() => setCategory(c)}
              style={[s.chip, active && s.chipActive]}
            >
              <Text style={[s.chipText, active && s.chipTextActive]}>{c}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={results}
        keyExtractor={(it) => it.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        ListEmptyComponent={
          loading ? (
            <View style={s.center}>
              <ActivityIndicator size="large" color={ORANGE} />
            </View>
          ) : (
            <Text style={s.empty}>
              {trimmed
                ? errMsg || "Nada encontrado."
                : "Busque por nome do produto."}
            </Text>
          )
        }
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  searchBar: {
    height: 48,
    margin: 16,
    borderRadius: 12,
    borderWidth: 1.4,
    borderColor: BORDER,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  input: { flex: 1, fontSize: 14 },

  chips: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  chip: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1.2,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
  },
  chipActive: { backgroundColor: "#FFF4EB", borderColor: ORANGE },
  chipText: { fontSize: 12, fontWeight: "700", color: "#333" },
  chipTextActive: { color: "#111" },

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f3f3",
  },
  itemImg: { width: 56, height: 56, borderRadius: 10, backgroundColor: "#eee" },
  itemName: { fontSize: 14, fontWeight: "800", color: "#111" },
  itemDesc: { fontSize: 12, color: "#666", marginTop: 2 },
  itemPrice: { fontSize: 13, fontWeight: "800", color: "#111", marginTop: 6 },

  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: ORANGE,
    alignItems: "center",
    justifyContent: "center",
  },

  center: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
  },
  empty: { textAlign: "center", color: "#666", marginTop: 24 },

  header: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: { fontSize: 18, fontWeight: "800", color: "#111" },
});

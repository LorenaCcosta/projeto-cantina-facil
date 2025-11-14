import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  SectionList,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db, auth } from "../../firebase/firebaseConfig";
import { Ionicons } from "@expo/vector-icons";
import NotificationBell from "../components/NotificationBell";

const W = Dimensions.get("window").width;
const GAP = 12;
const H_PADDING = 16;
const CARD_W = (W - H_PADDING * 2 - GAP * 2) / 3;

function pegarPrimeiroNome(nomeCompleto = "") {
  const [primeiro] = String(nomeCompleto).trim().split(/\s+/);
  return primeiro || "";
}
function separarEmLinhasDe3(itens) {
  const linhas = [];
  for (let i = 0; i < itens.length; i += 3) linhas.push(itens.slice(i, i + 3));
  return linhas;
}
function ordenarCategorias(categorias, preferencia) {
  const fixas = preferencia.filter((c) => categorias.includes(c));
  const outras = categorias.filter((c) => !preferencia.includes(c));
  return [...fixas, ...outras];
}

export default function HomeScreen({ navigation }) {
  const [primeiroNome, setPrimeiroNome] = useState("");
  const [sections, setSections] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const listRef = useRef(null);

  // 1) Nome do usuário
  useEffect(() => {
    async function carregarNome() {
      try {
        const user = auth.currentUser;
        if (!user) return;
        const ref = doc(db, "usuarios", user.uid);
        const snap = await getDoc(ref);
        const nome = snap.exists() ? snap.data()?.nome || "" : "";
        setPrimeiroNome(pegarPrimeiroNome(nome));
      } catch {
        setPrimeiroNome("");
      }
    }
    carregarNome();
  }, []);

  // 2) Produtos -> seções por categoria
  useEffect(() => {
    async function carregarProdutos() {
      try {
        const snap = await getDocs(collection(db, "produtos"));
        const todos = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        const disponiveis = todos.filter((p) => p?.disponivel);

        const porCategoria = {};
        for (const p of disponiveis) {
          const cat = p?.categoria || "Outros";
          if (!porCategoria[cat]) porCategoria[cat] = [];
          porCategoria[cat].push(p);
        }

        const ordemPreferida = ["Lanches", "Salgados", "Diversos", "Bebidas", "Doces", "Outros"];
        const nomes = Object.keys(porCategoria);
        const ordenadas = ordenarCategorias(nomes, ordemPreferida);

        const resultado = ordenadas.map((cat) => ({
          title: cat,
          data: separarEmLinhasDe3(porCategoria[cat]),
        }));

        setSections(resultado);
      } catch {
        setSections([]);
      } finally {
        setCarregando(false);
      }
    }
    carregarProdutos();
  }, []);

  // 3) Rolar até a categoria
  function irParaSecao(categoria) {
    const idx = sections.findIndex((s) => s.title === categoria);
    if (idx >= 0) {
      listRef.current?.scrollToLocation({
        sectionIndex: idx,
        itemIndex: 0,
        animated: true,
        viewOffset: 8,
      });
    }
  }

  // 4) Ver tudo -> navega para Busca com a categoria já selecionada
  function verTudo(categoria) {
    navigation.navigate("Tabs", {
      screen: "Busca",
      params: { initialCategory: categoria }, // SearchScreen deve ler esse param (patch abaixo)
    });
  }

  if (carregando) {
    return (
      <View style={s.center}>
        <ActivityIndicator size="large" color={"#FF9600"} />
        <Text style={{ marginTop: 8, color: "#666" }}>Carregando…</Text>
      </View>
    );
  }

  return (
    <View style={s.container}>
      {/* HEADER FIXO */}
      <View style={s.header}>
        <View style={s.headerRow}>
          <View>
            <Text style={s.ola}>Olá, {primeiroNome || "..."}!</Text>

            <TouchableOpacity style={s.cantinaRow} activeOpacity={0.7}>
              <Text style={s.cantinaNome}>Cantina Prates</Text>
              <Ionicons name="chevron-down" size={16} color="#3a2b00" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => navigation.navigate("Notificacoes")}>
            <NotificationBell count={2} />
          </TouchableOpacity>
        </View>

        {/* Categorias topo (rolável) */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.tabs}
        >
          {sections.map((sec) => (
            <TouchableOpacity
              key={sec.title}
              onPress={() => irParaSecao(sec.title)}
              style={s.tabBtn}
              activeOpacity={0.8}
            >
              <Text style={s.tabTxt}>{sec.title}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* LISTA */}
      <SectionList
        ref={listRef}
        sections={sections}
        keyExtractor={(_, i) => String(i)}
        ListHeaderComponent={<View style={{ height: 168 }} />}
        contentContainerStyle={{ paddingHorizontal: H_PADDING, paddingBottom: 120 }}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <View style={s.secHeader}>
            <Text style={s.secTitle}>{section.title}</Text>

            <TouchableOpacity
              onPress={() => verTudo(section.title)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={s.verTudo}>Ver tudo ›</Text>
            </TouchableOpacity>
          </View>
        )}
        renderItem={({ item: linha }) => (
          <View style={s.row}>
            {linha.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={s.card}
                activeOpacity={0.9}
                onPress={() => navigation.navigate("DetalheProduto", { produto: p })}
              >
                <Image source={{ uri: p.imagemUrl }} style={s.img} />
                <Text numberOfLines={1} style={s.nome}>
                  {p.nome}
                </Text>
                <Text style={s.preco}>
                  {Number(p.preco).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </Text>
              </TouchableOpacity>
            ))}

            {/* “fantasmas” para completar a linha com 3 colunas */}
            {Array.from({ length: 3 - linha.length }).map((_, i) => (
              <View key={`sp-${i}`} style={[s.card, { opacity: 0 }]} />
            ))}
          </View>
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },

  header: {
    position: "absolute",
    top: 0, left: 0, right: 0,
    height: 140,
    backgroundColor: "#fff",
    paddingTop: 24,
    paddingHorizontal: H_PADDING,
    zIndex: 10,

    // sombra leve, minimalista
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  ola: { fontSize: 18, fontWeight: "700", color: "#444" },
  cantinaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
    marginLeft: 122, // mantém o aspecto da sua versão
    marginBottom: 12,
  },
  cantinaNome: { fontWeight: "700", color: "#444", fontSize: 16 },

  tabs: { paddingTop: 10, paddingBottom: 6, columnGap: 20 },
  tabBtn: { paddingVertical: 4, paddingHorizontal: 2 },
  tabTxt: { fontSize: 15, fontWeight: "700", color: "#444" },

  secHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
    marginBottom: 8,
  },
  secTitle: { fontSize: 18, fontWeight: "800", color: "#111" },
  verTudo: { color: "#5A5A5A", fontWeight: "800" },

  row: { flexDirection: "row", columnGap: GAP, marginBottom: GAP },

  card: {
    width: CARD_W,
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 0,
    borderColor: "#f0f0f0",
  },
  img: {
    width: "100%",
    height: 86,
    borderRadius: 10,
    backgroundColor: "#f4f4f4",
    marginBottom: 6,
  },
  nome: { fontSize: 13, fontWeight: "800", color: "#222" },
  preco: { marginTop: 2, fontSize: 12.5, fontWeight: "800", color: "#111" },
});

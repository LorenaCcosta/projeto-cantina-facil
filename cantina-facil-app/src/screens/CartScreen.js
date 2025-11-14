import React from "react";
import {
  View, Text, FlatList, Image, TouchableOpacity, StyleSheet
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../components/CartContext";

export default function CartScreen() {
  const navigation = useNavigation();
  const { items, addItem, decrease, clear, total } = useCart();

  const goToDetails = (produto) => {
    navigation.navigate("DetalheProduto", { produto });
  };

  const renderItem = ({ item }) => {
    const precoUnit = Number(item.preco) || 0;
    const totalItem = precoUnit * (item.qtd || 0);

    return (
      <View style={s.itemRow}>
        <TouchableOpacity onPress={() => goToDetails(item)} style={{ flexDirection: "row", flex: 1 }}>
          <Image source={{ uri: item.imagemUrl }} style={s.itemImg} />
          <View style={{ flex: 1 }}>
            <Text numberOfLines={1} style={s.itemName}>{item.nome}</Text>
            {!!item.descricao && (
              <Text numberOfLines={1} style={s.itemDesc}>{item.descricao}</Text>
            )}

            {/* preço total do item: preco * qtd */}
            <Text style={s.itemPrice}>
              {totalItem.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
            </Text>
          </View>
        </TouchableOpacity>

        {/* Stepper */}
        <View style={s.stepper}>
          <TouchableOpacity onPress={() => decrease(item.id)} style={s.stepBtn}>
            <Text style={s.stepSign}>−</Text>
          </TouchableOpacity>

          <Text style={s.stepQty}>{item.qtd}</Text>

          <TouchableOpacity onPress={() => addItem(item, 1)} style={s.stepBtn}>
            <Text style={s.stepSign}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={s.container}>
      {/* Header */}
    <View style={s.header}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={22} color="#000" />
              </TouchableOpacity>
              <Text style={s.headerTitle}>Carrinho</Text>
              
        {items.length > 0 ? (
          <TouchableOpacity style={s.clearTextTou} onPress={clear}>
            <Text style={s.clearText}>Limpar</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 22 }} />
        )}
      </View>

      {/* Subtítulo */}
      <View style={s.subHeader}>
        <Text style={s.subHeaderText}>Itens no carrinho</Text>
      </View>

      {/* Lista */}
      <FlatList
        data={items}
        keyExtractor={(it, idx) => `${String(it.id ?? it.nome)}#${idx}`}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 120 }}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 32, color: "#666" }}>
            Seu carrinho está vazio.
          </Text>
        }
        ItemSeparatorComponent={() => <View style={s.separator} />}
      />

      {/* Barra total + Continuar */}
      <View style={s.totalBar}>
        <View>
          <Text style={s.totalLabel}>Total</Text>
          <Text style={s.totalValue}>
            {total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
          </Text>
        </View>

        <TouchableOpacity
          disabled={items.length === 0}
          onPress={() => navigation.navigate("Pagamento")}
          style={[s.ctaBtn, items.length === 0 && { opacity: 0.4 }]}
        >
          <Text style={s.ctaText}>Continuar</Text>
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
  clearText: { color: "#FF8C00", fontWeight: "700", },

  subHeader: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 6 },
  subHeaderText: { fontSize: 16, fontWeight: "700" },

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  itemImg: { width: 54, height: 54, borderRadius: 8, marginRight: 12, backgroundColor: "#eee" },
  itemName: { fontSize: 14, fontWeight: "700", color: "#111" },
  itemDesc: { fontSize: 12, color: "#6b6b6b", marginTop: 2 },
  itemPrice: { fontSize: 13, fontWeight: "700", color: "#111", marginTop: 4 },

  stepper: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
    marginLeft: 12,
  },
  stepBtn: {
    width: 28, height: 28, borderRadius: 14,
    alignItems: "center", justifyContent: "center",
    backgroundColor: "#F6F6F6",
  },
  stepSign: { fontSize: 18, fontWeight: "700", color: "#333" },
  stepQty: { minWidth: 18, textAlign: "center", fontSize: 14, fontWeight: "700" },

  separator: { height: 1, backgroundColor: "#f0f0f0" },

  totalBar: {
    position: "absolute",
    left: 0, right: 0, bottom: 0,
    height: 72,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderTopWidth: 1, borderTopColor: "#eee",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  totalLabel: { fontSize: 12, fontWeight: "700", color: "#666" },
  totalValue: { fontSize: 18, fontWeight: "800", color: "#111" },

  ctaBtn: {
    flexShrink: 0,
    paddingHorizontal: 22,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FF8C00",
  },
  ctaText: { color: "#fff", fontSize: 16, fontWeight: "800" },

  clearTextTou: {top: 46}
});

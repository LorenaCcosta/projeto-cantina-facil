import React from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { SEARCH_CATEGORIES } from "../../domain/constants/catalog";
import { formatCurrency } from "../../shared/utils/formatters";
import ScreenHeader from "../components/ScreenHeader";
import { useCartActions } from "../contexts/CartContext";
import { useProductSearch } from "../hooks/useProductSearch";
import { ROUTES } from "../navigation/routes";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

export default function SearchScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { addItem } = useCartActions();

  const initialCategory = route?.params?.initialCategory;
  const {
    queryText,
    setQueryText,
    category,
    setCategory,
    results,
    loading,
    error,
    hasActiveFilter,
    submitSearchNow,
  } = useProductSearch(initialCategory);

  const goToDetails = (product) => {
    Keyboard.dismiss();
    navigation.navigate(ROUTES.PRODUCT_DETAILS, { produto: product });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => goToDetails(item)}
      style={styles.itemRow}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.imagemUrl }} style={styles.itemImg} />
      <View style={styles.itemInfo}>
        <Text style={styles.itemName} numberOfLines={1}>
          {item.nome}
        </Text>
        {!!item.descricao && (
          <Text style={styles.itemDesc} numberOfLines={2}>
            {item.descricao}
          </Text>
        )}
        <Text style={styles.itemPrice}>{formatCurrency(item.preco)}</Text>
      </View>
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => addItem(item, 1)}
        activeOpacity={0.9}
        accessibilityLabel={`Adicionar ${item.nome} ao carrinho`}
      >
        <Ionicons name="add" size={18} color="#fff" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  let emptyMessage = "Busque por nome do produto.";
  if (error) {
    emptyMessage = error;
  } else if (hasActiveFilter) {
    emptyMessage = "Nada encontrado.";
  }

  return (
    <View style={styles.container}>
      <ScreenHeader title="Busca" onBack={() => navigation.goBack()} />

      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={COLORS.textMuted} />
        <TextInput
          placeholder="Buscar produtos..."
          value={queryText}
          onChangeText={setQueryText}
          style={styles.input}
          returnKeyType="search"
          onSubmitEditing={submitSearchNow}
        />
        {queryText.length > 0 && (
          <TouchableOpacity onPress={() => setQueryText("")}>
            <Ionicons name="close-circle" size={18} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScroll}
        contentContainerStyle={styles.chips}
      >
        {SEARCH_CATEGORIES.map((cat) => {
          const active = category === cat;
          let emptyMessage = "Busque por nome do produto.";
          if (error) {
            emptyMessage = error;
          } else if (hasActiveFilter) {
            emptyMessage = "Nada encontrado.";
          }

          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setCategory(cat)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <FlatList
        data={results}
        keyExtractor={(it) => it.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: SPACING.lg, paddingBottom: 24 }}
        ListEmptyComponent={
          loading ? (
            <View style={styles.center}>
              <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
          ) : (
            <Text style={styles.empty}>{emptyMessage}</Text>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  searchBar: {
    height: 48,
    margin: SPACING.lg,
    borderRadius: RADII.xl,
    borderWidth: 1.4,
    borderColor: COLORS.primaryBorder,
    paddingHorizontal: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  input: { flex: 1, fontSize: FONT_SIZES.md },
  chipsScroll: {
    flexGrow: 0,
    marginBottom: SPACING.sm,
  },
  chips: {
    flexDirection: "row",
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },
  chip: {
    height: 32,
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.pill,
    borderWidth: 1.2,
    borderColor: COLORS.primaryBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  chipActive: { backgroundColor: COLORS.primarySoftBg, borderColor: COLORS.primary },
  chipText: { fontSize: FONT_SIZES.xs, fontWeight: "700", color: "#333" },
  chipTextActive: { color: COLORS.textPrimary },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f3f3",
  },
  itemImg: {
    width: 56,
    height: 56,
    borderRadius: RADII.lg,
    backgroundColor: COLORS.borderLight,
  },
  itemInfo: { flex: 1, marginRight: SPACING.sm },
  itemName: { fontSize: FONT_SIZES.md, fontWeight: "800", color: COLORS.textPrimary },
  itemDesc: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted, marginTop: 2 },
  itemPrice: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginTop: 6,
  },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: RADII.lg,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.xxl,
  },
  empty: { textAlign: "center", color: COLORS.textMuted, marginTop: SPACING.xxl },
});

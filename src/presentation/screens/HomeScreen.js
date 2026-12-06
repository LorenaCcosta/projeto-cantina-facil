import React, { useRef } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { formatCurrency } from "../../shared/utils/formatters";
import NotificationBell from "../components/NotificationBell";
import { useAuth } from "../contexts/AuthContext";
import { useHomeCatalog } from "../hooks/useHomeCatalog";
import { ROUTES } from "../navigation/routes";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

const GAP = 12;
const H_PADDING = 16;

export default function HomeScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - H_PADDING * 2 - GAP * 2) / 3;

  const { firstName } = useAuth();
  const { sections, loading, error, reload } = useHomeCatalog();
  const listRef = useRef(null);

  function scrollToSection(category) {
    const idx = sections.findIndex((sec) => sec.title === category);
    if (idx >= 0) {
      listRef.current?.scrollToLocation({
        sectionIndex: idx,
        itemIndex: 0,
        animated: true,
        viewOffset: 8,
      });
    }
  }

  function seeAllInCategory(category) {
    navigation.navigate(ROUTES.SEARCH_TAB, { initialCategory: category });
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Carregando…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={reload}>
          <Text style={styles.retryText}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Olá, {firstName || "..."}!</Text>
            <TouchableOpacity style={styles.canteenRow} activeOpacity={0.7}>
              <Text style={styles.canteenName}>Cantina Prates</Text>
              <Ionicons name="chevron-down" size={16} color="#3a2b00" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => navigation.navigate(ROUTES.NOTIFICATIONS)}>
            <NotificationBell count={2} />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabs}
        >
          {sections.map((sec) => (
            <TouchableOpacity
              key={sec.title}
              onPress={() => scrollToSection(sec.title)}
              style={styles.tabBtn}
              activeOpacity={0.8}
            >
              <Text style={styles.tabTxt}>{sec.title}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <SectionList
        ref={listRef}
        sections={sections}
        keyExtractor={(_, idx) => String(idx)}
        ListHeaderComponent={<View style={{ height: 168 }} />}
        contentContainerStyle={{ paddingHorizontal: H_PADDING, paddingBottom: 120 }}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <View style={styles.secHeader}>
            <Text style={styles.secTitle}>{section.title}</Text>
            <TouchableOpacity
              onPress={() => seeAllInCategory(section.title)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.seeAll}>Ver tudo ›</Text>
            </TouchableOpacity>
          </View>
        )}
        renderItem={({ item: row }) => (
          <View style={styles.row}>
            {row.map((product) => (
              <TouchableOpacity
                key={product.id}
                style={[styles.card, { width: cardWidth }]}
                activeOpacity={0.9}
                onPress={() =>
                  navigation.navigate(ROUTES.PRODUCT_DETAILS, { produto: product })
                }
              >
                <Image source={{ uri: product.imagemUrl }} style={styles.img} />
                <Text numberOfLines={1} style={styles.nome}>
                  {product.nome}
                </Text>
                <Text style={styles.preco}>{formatCurrency(product.preco)}</Text>
              </TouchableOpacity>
            ))}

            {["slot-1", "slot-2"].slice(0, 3 - row.length).map((slot) => (
              <View
                key={`${row[0]?.id ?? "row"}-${slot}`}
                style={[styles.card, { width: cardWidth, opacity: 0 }]}
              />
            ))}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.background,
    padding: SPACING.xl,
  },
  loadingText: { marginTop: SPACING.sm, color: COLORS.textMuted },
  errorText: { color: COLORS.textMuted, textAlign: "center", marginBottom: SPACING.md },
  retryBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 10,
    borderRadius: RADII.lg,
  },
  retryText: { color: "#fff", fontWeight: "700" },

  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 140,
    backgroundColor: COLORS.background,
    paddingTop: SPACING.xxl,
    paddingHorizontal: H_PADDING,
    zIndex: 10,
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
  greeting: { fontSize: FONT_SIZES.xl, fontWeight: "700", color: COLORS.textSecondary },
  canteenRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
    marginLeft: 122,
    marginBottom: SPACING.md,
  },
  canteenName: {
    fontWeight: "700",
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.lg,
  },

  tabs: { paddingTop: 10, paddingBottom: 6, columnGap: 20 },
  tabBtn: { paddingVertical: 4, paddingHorizontal: 2 },
  tabTxt: { fontSize: 15, fontWeight: "700", color: COLORS.textSecondary },

  secHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  secTitle: { fontSize: FONT_SIZES.xl, fontWeight: "800", color: COLORS.textPrimary },
  seeAll: { color: "#5A5A5A", fontWeight: "800" },

  row: { flexDirection: "row", columnGap: GAP, marginBottom: GAP },
  card: {
    backgroundColor: COLORS.background,
    borderRadius: RADII.md,
    padding: 0,
    borderColor: "#f0f0f0",
  },
  img: {
    width: "100%",
    height: 86,
    borderRadius: RADII.lg,
    backgroundColor: "#f4f4f4",
    marginBottom: 6,
  },
  nome: { fontSize: FONT_SIZES.sm, fontWeight: "800", color: "#222" },
  preco: { marginTop: 2, fontSize: 12.5, fontWeight: "800", color: COLORS.textPrimary },
});

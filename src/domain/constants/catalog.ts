export const PREFERRED_CATEGORY_ORDER: readonly string[] = [
  "Lanches",
  "Salgados",
  "Diversos",
  "Bebidas",
  "Doces",
  "Outros",
];

export const ALL_CATEGORY = "todas";

export const SEARCH_CATEGORIES: readonly string[] = [
  ALL_CATEGORY,
  ...PREFERRED_CATEGORY_ORDER,
];

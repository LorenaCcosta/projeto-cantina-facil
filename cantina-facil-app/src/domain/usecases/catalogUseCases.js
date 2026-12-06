import { normalizeText } from "../../shared/utils/formatters.js";
import { ALL_CATEGORY, PREFERRED_CATEGORY_ORDER } from "../constants/catalog.js";

/**
 * Splits a flat array into rows of `columns` length.
 */
export function chunkIntoRows(items, columns = 3) {
  const rows = [];
  for (let i = 0; i < items.length; i += columns) {
    rows.push(items.slice(i, i + columns));
  }
  return rows;
}

/**
 * Orders category names putting preferred categories first in declared order.
 */
export function sortCategories(categories, preferredOrder = PREFERRED_CATEGORY_ORDER) {
  const fixed = preferredOrder.filter((cat) => categories.includes(cat));
  const others = categories.filter((cat) => !preferredOrder.includes(cat));
  return [...fixed, ...others];
}

/**
 * Groups available products by category and chunks each section into 3-column rows.
 */
export function groupProductsByCategory(
  products,
  preferredOrder = PREFERRED_CATEGORY_ORDER
) {
  const available = (products || []).filter((product) => Boolean(product?.disponivel));
  const byCategory = {};

  for (const product of available) {
    const category = product?.categoria || "Outros";
    if (!byCategory[category]) byCategory[category] = [];
    byCategory[category].push(product);
  }

  const orderedCategories = sortCategories(Object.keys(byCategory), preferredOrder);
  return orderedCategories.map((title) => ({
    title,
    data: chunkIntoRows(byCategory[title], 3),
  }));
}

/**
 * Checks whether a product's name or description contains the normalized query.
 */
export function matchesProductQuery(product, normalizedQuery) {
  if (!normalizedQuery) return true;
  const name = normalizeText(product?.nome || "");
  const description = normalizeText(product?.descricao || "");
  return name.includes(normalizedQuery) || description.includes(normalizedQuery);
}

/**
 * Filters available products by category and search text, prioritizing prefix matches.
 */
export function filterAndSortProducts(
  products,
  { queryText = "", category = ALL_CATEGORY } = {}
) {
  const normalizedQuery = normalizeText(String(queryText || "").trim());
  const available = (products || []).filter((product) => Boolean(product?.disponivel));

  const byCategory =
    category && category !== ALL_CATEGORY
      ? available.filter((product) => (product?.categoria || "Outros") === category)
      : available;

  if (!normalizedQuery) {
    return [...byCategory].sort((a, b) =>
      normalizeText(a?.nome || "").localeCompare(normalizeText(b?.nome || ""))
    );
  }

  const matched = byCategory.filter((product) =>
    matchesProductQuery(product, normalizedQuery)
  );

  return matched.sort((a, b) => {
    const nameA = normalizeText(a?.nome || "");
    const nameB = normalizeText(b?.nome || "");
    const startsA = nameA.startsWith(normalizedQuery) ? 0 : 1;
    const startsB = nameB.startsWith(normalizedQuery) ? 0 : 1;
    if (startsA !== startsB) return startsA - startsB;
    return nameA.localeCompare(nameB);
  });
}

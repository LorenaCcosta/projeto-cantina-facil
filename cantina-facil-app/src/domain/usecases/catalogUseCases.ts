import { normalizeText } from "../../shared/utils/formatters.ts";
import { ALL_CATEGORY, PREFERRED_CATEGORY_ORDER } from "../constants/catalog.ts";
import type { CatalogSection, Product } from "../types.ts";

/**
 * Splits a flat array into rows of `columns` length.
 */
export function chunkIntoRows<T>(items: T[], columns = 3): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += columns) {
    rows.push(items.slice(i, i + columns));
  }
  return rows;
}

/**
 * Orders category names putting preferred categories first in declared order.
 */
export function sortCategories(
  categories: string[],
  preferredOrder: readonly string[] = PREFERRED_CATEGORY_ORDER
): string[] {
  const fixed = preferredOrder.filter((cat) => categories.includes(cat));
  const others = categories.filter((cat) => !preferredOrder.includes(cat));
  return [...fixed, ...others];
}

/**
 * Groups available products by category and chunks each section into 3-column rows.
 */
export function groupProductsByCategory(
  products: Product[],
  preferredOrder: readonly string[] = PREFERRED_CATEGORY_ORDER
): CatalogSection[] {
  const available = (products || []).filter((product) => Boolean(product?.disponivel));
  const byCategory: Record<string, Product[]> = {};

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
export function matchesProductQuery(
  product: Pick<Product, "nome" | "descricao">,
  normalizedQuery: string
): boolean {
  if (!normalizedQuery) return true;
  const name = normalizeText(product?.nome || "");
  const description = normalizeText(product?.descricao || "");
  return name.includes(normalizedQuery) || description.includes(normalizedQuery);
}

/**
 * Filters available products by category and search text, prioritizing prefix matches.
 */
export function filterAndSortProducts(
  products: Product[],
  {
    queryText = "",
    category = ALL_CATEGORY,
  }: { queryText?: string; category?: string } = {}
): Product[] {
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

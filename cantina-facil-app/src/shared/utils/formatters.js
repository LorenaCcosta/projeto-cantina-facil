/**
 * Formats a numeric value as Brazilian Real (BRL).
 * @param {number|string} value
 * @returns {string}
 */
export function formatCurrency(value) {
  const num = Number(value);
  const safeValue = Number.isFinite(num) ? num : 0;

  try {
    return safeValue.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  } catch {
    return `R$ ${safeValue.toFixed(2).replace(".", ",")}`;
  }
}

/**
 * Formats a Firestore Timestamp, Date, number, or ISO string to pt-BR locale string.
 * @param {*} timestamp
 * @returns {string}
 */
export function formatDate(timestamp) {
  try {
    if (timestamp === null || timestamp === undefined || timestamp === "") {
      return "-";
    }
    const date =
      typeof timestamp?.toDate === "function"
        ? timestamp.toDate()
        : timestamp instanceof Date
          ? timestamp
          : new Date(timestamp);

    if (Number.isNaN(date.getTime())) {
      return "-";
    }
    return date.toLocaleString("pt-BR");
  } catch {
    return "-";
  }
}

/**
 * Extracts the first whitespace-delimited token from a full name.
 * @param {string} [fullName=""]
 * @returns {string}
 */
export function getFirstName(fullName = "") {
  const trimmed = String(fullName || "").trim();
  if (!trimmed) return "";
  return trimmed.split(/\s+/)[0] || "";
}

/**
 * Normalizes text for case- and accent-insensitive comparisons.
 * @param {string} [str=""]
 * @returns {string}
 */
export function normalizeText(str = "") {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

/**
 * Formats an order ID into a short uppercase display code.
 * @param {string} [orderId=""]
 * @returns {string}
 */
export function formatOrderCode(orderId = "") {
  return `#${String(orderId || "").slice(0, 6).toUpperCase()}`;
}

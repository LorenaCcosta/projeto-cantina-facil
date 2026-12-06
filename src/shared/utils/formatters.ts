/**
 * Formats a numeric value as Brazilian Real (BRL).
 */
export function formatCurrency(value: unknown): string {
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

interface FirestoreTimestampLike {
  toDate: () => Date;
}

function isFirestoreTimestamp(value: unknown): value is FirestoreTimestampLike {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as FirestoreTimestampLike).toDate === "function"
  );
}

/**
 * Formats a Firestore Timestamp, Date, number, or ISO string to pt-BR locale string.
 */
export function formatDate(timestamp: unknown): string {
  try {
    if (timestamp === null || timestamp === undefined || timestamp === "") {
      return "-";
    }

    let date: Date;
    if (isFirestoreTimestamp(timestamp)) {
      date = timestamp.toDate();
    } else if (timestamp instanceof Date) {
      date = timestamp;
    } else if (typeof timestamp === "string" || typeof timestamp === "number") {
      date = new Date(timestamp);
    } else {
      return "-";
    }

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
 */
export function getFirstName(fullName = ""): string {
  const trimmed = String(fullName || "").trim();
  if (!trimmed) return "";
  return trimmed.split(/\s+/)[0] || "";
}

/**
 * Normalizes text for case- and accent-insensitive comparisons.
 */
export function normalizeText(str = ""): string {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

/**
 * Formats an order ID into a short uppercase display code.
 */
export function formatOrderCode(orderId = ""): string {
  return `#${String(orderId || "")
    .slice(0, 6)
    .toUpperCase()}`;
}

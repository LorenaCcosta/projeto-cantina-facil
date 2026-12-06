import test from "node:test";
import assert from "node:assert/strict";
import {
  formatCurrency,
  formatDate,
  formatOrderCode,
  getFirstName,
  normalizeText,
} from "../src/shared/utils/formatters.js";

test("formatCurrency formats BRL values safely", () => {
  const formatted = formatCurrency(12.5);
  assert.match(formatted, /12,50/);
  assert.match(formatCurrency("invalid"), /0,00/);
});

test("formatDate handles empty, Date, and Firestore-like timestamp", () => {
  assert.equal(formatDate(null), "-");
  assert.equal(formatDate("not-a-date"), "-");
  const fakeTimestamp = { toDate: () => new Date("2026-05-01T12:00:00Z") };
  assert.notEqual(formatDate(fakeTimestamp), "-");
});

test("getFirstName extracts first token", () => {
  assert.equal(getFirstName("  Maria Clara  "), "Maria");
  assert.equal(getFirstName(""), "");
});

test("normalizeText lowercases and strips diacritics", () => {
  assert.equal(normalizeText("Pão de Açúcar"), "pao de acucar");
});

test("formatOrderCode returns 6-char uppercase code", () => {
  assert.equal(formatOrderCode("abc123456"), "#ABC123");
});

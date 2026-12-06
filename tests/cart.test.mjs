import test from "node:test";
import assert from "node:assert/strict";
import {
  addCartItem,
  buildOrderItemsFromCart,
  calculateCartCount,
  calculateCartTotal,
  decreaseCartItem,
  removeCartItem,
  setCartItemQuantity,
} from "../src/domain/entities/cart.ts";

const coxinha = { id: "1", nome: "Coxinha", preco: 6.5, imagemUrl: "https://img/1.png" };
const suco = { id: "2", nome: "Suco", preco: 5, imagemUrl: null };

test("addCartItem adds new item and increments existing item immutably", () => {
  const initial = [];
  const afterFirst = addCartItem(initial, coxinha, 2);
  assert.equal(initial.length, 0);
  assert.deepEqual(afterFirst, [{ ...coxinha, qtd: 2 }]);

  const afterSecond = addCartItem(afterFirst, coxinha, 1);
  assert.deepEqual(afterSecond, [{ ...coxinha, qtd: 3 }]);
});

test("decreaseCartItem decrements quantity and removes item when zero", () => {
  const items = [
    { ...coxinha, qtd: 2 },
    { ...suco, qtd: 1 },
  ];
  const afterDec = decreaseCartItem(items, "1");
  assert.equal(afterDec[0].qtd, 1);

  const afterRemove = decreaseCartItem(afterDec, "1");
  assert.equal(afterRemove.length, 1);
  assert.equal(afterRemove[0].id, "2");
});

test("setCartItemQuantity updates or removes item", () => {
  const items = [{ ...coxinha, qtd: 2 }];
  assert.equal(setCartItemQuantity(items, "1", 5)[0].qtd, 5);
  assert.equal(setCartItemQuantity(items, "1", 0).length, 0);
});

test("removeCartItem removes matching item", () => {
  const items = [
    { ...coxinha, qtd: 2 },
    { ...suco, qtd: 1 },
  ];
  const result = removeCartItem(items, "1");
  assert.deepEqual(result, [{ ...suco, qtd: 1 }]);
});

test("calculateCartCount, calculateCartTotal, and buildOrderItemsFromCart", () => {
  const items = [
    { ...coxinha, qtd: 2 },
    { ...suco, qtd: 3 },
  ];
  assert.equal(calculateCartCount(items), 5);
  assert.equal(calculateCartTotal(items), 28);
  assert.deepEqual(buildOrderItemsFromCart(items), [
    { id: "1", nome: "Coxinha", preco: 6.5, qtd: 2, imagemUrl: "https://img/1.png" },
    { id: "2", nome: "Suco", preco: 5, qtd: 3, imagemUrl: null },
  ]);
});

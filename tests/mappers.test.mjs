import test from "node:test";
import assert from "node:assert/strict";
import { mapDocToProduct } from "../src/data/firebase/mappers/productMapper.ts";
import {
  mapDocToOrder,
  mapOrderInputToFirestore,
} from "../src/data/firebase/mappers/orderMapper.ts";

test("mapDocToProduct normalizes Firestore product snapshot", () => {
  const product = mapDocToProduct({
    id: "prod-1",
    data: () => ({
      nome: "Coxinha",
      descricao: "Frango",
      preco: "6.5",
      categoria: "Salgados",
      imagemUrl: "https://example.com/coxinha.png",
      disponivel: 1,
    }),
  });

  assert.deepEqual(product, {
    id: "prod-1",
    nome: "Coxinha",
    descricao: "Frango",
    preco: 6.5,
    categoria: "Salgados",
    imagemUrl: "https://example.com/coxinha.png",
    disponivel: true,
  });
});

test("mapDocToOrder and mapOrderInputToFirestore normalize order data", () => {
  const order = mapDocToOrder({
    id: "ord-1",
    data: () => ({
      userId: "user-1",
      status: "concluido",
      total: "15",
      paymentMethod: "pix",
      createdAt: "2026-01-01",
      items: [{ id: "1", nome: "Suco", preco: 5, qtd: 3, imagemUrl: null }],
    }),
  });

  assert.equal(order.id, "ord-1");
  assert.equal(order.total, 15);
  assert.equal(order.status, "concluido");

  const payload = mapOrderInputToFirestore({
    userId: "user-1",
    items: [
      {
        id: "1",
        nome: "Suco",
        descricao: "Laranja",
        preco: 5,
        categoria: "Bebidas",
        imagemUrl: null,
        disponivel: true,
        qtd: 3,
      },
    ],
    total: 15,
    paymentMethod: "pix",
    createdAt: "SERVER_TS",
  });

  assert.equal(payload.status, "em_andamento");
  assert.equal(payload.items.length, 1);
  assert.deepEqual(payload.items[0], {
    id: "1",
    nome: "Suco",
    preco: 5,
    qtd: 3,
    imagemUrl: null,
  });
});

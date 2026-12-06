import test from "node:test";
import assert from "node:assert/strict";
import {
  chunkIntoRows,
  filterAndSortProducts,
  groupProductsByCategory,
  sortCategories,
} from "../src/domain/usecases/catalogUseCases.ts";

const products = [
  {
    id: "1",
    nome: "Café Expresso",
    descricao: "Forte",
    categoria: "Bebidas",
    disponivel: true,
  },
  {
    id: "2",
    nome: "Coxinha de Frango",
    descricao: "Salgado assado",
    categoria: "Salgados",
    disponivel: true,
  },
  {
    id: "3",
    nome: "Pão de Queijo",
    descricao: "Mineiro",
    categoria: "Salgados",
    disponivel: true,
  },
  {
    id: "4",
    nome: "Brigadeiro",
    descricao: "Chocolate",
    categoria: "Doces",
    disponivel: false,
  },
  {
    id: "5",
    nome: "X-Salada",
    descricao: "Lanche natural",
    categoria: "Lanches",
    disponivel: true,
  },
  {
    id: "6",
    nome: "Bolo de Cenoura",
    descricao: "Com chocolate",
    categoria: "Doces",
    disponivel: true,
  },
];

test("chunkIntoRows splits items into rows of 3", () => {
  const rows = chunkIntoRows([1, 2, 3, 4], 3);
  assert.deepEqual(rows, [[1, 2, 3], [4]]);
});

test("sortCategories preserves preferred order and appends extras", () => {
  const ordered = sortCategories(["Doces", "Extras", "Lanches"], ["Lanches", "Doces"]);
  assert.deepEqual(ordered, ["Lanches", "Doces", "Extras"]);
});

test("groupProductsByCategory filters unavailable and groups into 3-column rows", () => {
  const sections = groupProductsByCategory(products);
  assert.deepEqual(
    sections.map((s) => s.title),
    ["Lanches", "Salgados", "Bebidas", "Doces"]
  );
  assert.equal(sections[1].data[0].length, 2);
});

test("filterAndSortProducts normalizes accents and prioritizes prefix matches", () => {
  const byAccent = filterAndSortProducts(products, {
    queryText: "cafe",
    category: "todas",
  });
  assert.deepEqual(
    byAccent.map((p) => p.id),
    ["1"]
  );

  const byCategory = filterAndSortProducts(products, {
    queryText: "",
    category: "Salgados",
  });
  assert.deepEqual(
    byCategory.map((p) => p.id),
    ["2", "3"]
  );

  const prefixPriority = filterAndSortProducts(
    [
      {
        id: "a",
        nome: "Suco de Coxinha",
        descricao: "",
        categoria: "Salgados",
        disponivel: true,
      },
      {
        id: "b",
        nome: "Coxinha Especial",
        descricao: "",
        categoria: "Salgados",
        disponivel: true,
      },
    ],
    { queryText: "coxinha", category: "todas" }
  );
  assert.deepEqual(
    prefixPriority.map((p) => p.id),
    ["b", "a"]
  );
});

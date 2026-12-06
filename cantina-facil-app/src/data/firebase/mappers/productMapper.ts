import type { Product } from "../../../domain/types.ts";

export interface DocSnapshotLike {
  id: string;
  data: () => Record<string, unknown> | undefined;
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" && value.length > 0 ? value : fallback;
}

/**
 * Maps a Firestore product document snapshot to a normalized Product entity.
 */
export function mapDocToProduct(docSnap: DocSnapshotLike): Product {
  const data = docSnap.data() || {};
  return {
    id: docSnap.id,
    nome: asString(data.nome),
    descricao: asString(data.descricao),
    preco: Number(data.preco) || 0,
    categoria: asString(data.categoria, "Outros"),
    imagemUrl: typeof data.imagemUrl === "string" ? data.imagemUrl : null,
    disponivel: Boolean(data.disponivel),
  };
}

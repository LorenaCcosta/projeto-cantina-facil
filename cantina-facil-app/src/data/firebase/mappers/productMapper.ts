import type { Product } from "../../../domain/types.ts";

export interface DocSnapshotLike {
  id: string;
  data: () => Record<string, unknown> | undefined;
}

/**
 * Maps a Firestore product document snapshot to a normalized Product entity.
 */
export function mapDocToProduct(docSnap: DocSnapshotLike): Product {
  const data = docSnap.data() || {};
  return {
    id: docSnap.id,
    nome: String(data.nome || ""),
    descricao: String(data.descricao || ""),
    preco: Number(data.preco) || 0,
    categoria: String(data.categoria || "Outros"),
    imagemUrl: typeof data.imagemUrl === "string" ? data.imagemUrl : null,
    disponivel: Boolean(data.disponivel),
  };
}

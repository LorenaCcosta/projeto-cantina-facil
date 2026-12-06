/**
 * Maps a Firestore product document snapshot to a normalized Product entity.
 */
export function mapDocToProduct(docSnap) {
  const data = docSnap.data() || {};
  return {
    id: docSnap.id,
    nome: data.nome || "",
    descricao: data.descricao || "",
    preco: Number(data.preco) || 0,
    categoria: data.categoria || "Outros",
    imagemUrl: data.imagemUrl || null,
    disponivel: Boolean(data.disponivel),
  };
}

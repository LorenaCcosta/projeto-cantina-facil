import { collection, getDocs } from "firebase/firestore";
import type { Product, ProductRepository } from "../../../domain/types.ts";
import { db } from "../firebaseConfig.ts";
import { mapDocToProduct } from "../mappers/productMapper.ts";

export const firebaseProductRepository: ProductRepository = {
  async getAvailableProducts(): Promise<Product[]> {
    const snap = await getDocs(collection(db, "produtos"));
    return snap.docs.map(mapDocToProduct).filter((product) => product.disponivel);
  },
};

import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { mapDocToProduct } from "../mappers/productMapper";

export const firebaseProductRepository = {
  async getAvailableProducts() {
    const snap = await getDocs(collection(db, "produtos"));
    return snap.docs.map(mapDocToProduct).filter((product) => product.disponivel);
  },
};

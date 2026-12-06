import { firebaseAuthRepository } from "./firebase/repositories/firebaseAuthRepository";
import { firebaseOrderRepository } from "./firebase/repositories/firebaseOrderRepository";
import { firebaseProductRepository } from "./firebase/repositories/firebaseProductRepository";
import { firebaseUserRepository } from "./firebase/repositories/firebaseUserRepository";

export const authRepository = firebaseAuthRepository;
export const userRepository = firebaseUserRepository;
export const productRepository = firebaseProductRepository;
export const orderRepository = firebaseOrderRepository;

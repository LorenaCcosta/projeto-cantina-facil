import type {
  AuthRepository,
  OrderRepository,
  ProductRepository,
  UserRepository,
} from "../domain/types.ts";
import { firebaseAuthRepository } from "./firebase/repositories/firebaseAuthRepository.ts";
import { firebaseOrderRepository } from "./firebase/repositories/firebaseOrderRepository.ts";
import { firebaseProductRepository } from "./firebase/repositories/firebaseProductRepository.ts";
import { firebaseUserRepository } from "./firebase/repositories/firebaseUserRepository.ts";

export const authRepository: AuthRepository = firebaseAuthRepository;
export const userRepository: UserRepository = firebaseUserRepository;
export const productRepository: ProductRepository = firebaseProductRepository;
export const orderRepository: OrderRepository = firebaseOrderRepository;

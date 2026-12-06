export type OrderStatus = "em_andamento" | "concluido" | "cancelado";

export type PaymentMethodId = "wallet" | "pix" | "money" | "card";

export interface Product {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  imagemUrl: string | null;
  disponivel: boolean;
}

export interface CartItem extends Product {
  qtd: number;
}

export interface OrderItem {
  id: string;
  nome: string;
  preco: number;
  qtd: number;
  imagemUrl: string | null;
  descricao?: string;
  categoria?: string;
}

export interface Order {
  id: string;
  userId: string | null;
  status: OrderStatus | string;
  total: number;
  paymentMethod: PaymentMethodId | string;
  createdAt: unknown;
  items: OrderItem[];
}

export interface OrderInput {
  userId: string;
  items: CartItem[];
  total: number;
  paymentMethod: PaymentMethodId | string;
  createdAt?: unknown;
}

export interface UserProfile {
  id: string;
  nome?: string;
  email?: string;
  [key: string]: unknown;
}

export interface CatalogSection {
  title: string;
  data: Product[][];
}

export type AuthErrorContext = "login" | "register" | "resetPassword";

export interface AuthErrorDescriptor {
  field: string | null;
  message: string;
  isAlert: boolean;
  alertTitle?: string;
}

export interface RegistrationInput {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  acceptedTerms?: boolean;
}

export interface RegistrationErrors {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: string;
}

export interface RegistrationValidationResult {
  isValid: boolean;
  errors: RegistrationErrors;
}

export interface PasswordResetValidationResult {
  isValid: boolean;
  error: string;
}

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export interface AuthRepository {
  login(email: string, password: string): Promise<AuthUser>;
  register(input: { email: string; password: string; name: string }): Promise<AuthUser>;
  sendPasswordReset(email: string): Promise<void>;
  logout(): Promise<void>;
  subscribeAuthState(callback: (user: AuthUser | null) => void): () => void;
  getCurrentUser(): AuthUser | null;
}

export interface UserRepository {
  getUserProfile(uid: string): Promise<UserProfile | null>;
}

export interface ProductRepository {
  getAvailableProducts(): Promise<Product[]>;
}

export interface OrderRepository {
  createOrder(input: Omit<OrderInput, "createdAt">): Promise<string>;
  subscribeUserOrders(
    userId: string,
    onData: (orders: Order[]) => void,
    onError?: (error: unknown) => void
  ): () => void;
  subscribeOrderById(
    orderId: string,
    onData: (order: Order | null) => void,
    onError?: (error: unknown) => void
  ): () => void;
}

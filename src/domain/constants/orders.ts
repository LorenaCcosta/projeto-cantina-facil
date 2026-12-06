import type { OrderStatus, PaymentMethodId } from "../types.ts";

export const ORDER_STATUS = {
  IN_PROGRESS: "em_andamento",
  COMPLETED: "concluido",
  CANCELED: "cancelado",
} as const satisfies Record<string, OrderStatus>;

export interface OrderStatusStyle {
  label: string;
  bg: string;
  color: string;
}

export const ORDER_STATUS_CONFIG: Record<string, OrderStatusStyle> = {
  [ORDER_STATUS.IN_PROGRESS]: {
    label: "Em andamento",
    bg: "#FFF1D6",
    color: "#9A5A00",
  },
  [ORDER_STATUS.COMPLETED]: {
    label: "Concluído",
    bg: "#DFF5E5",
    color: "#0E7A3D",
  },
  [ORDER_STATUS.CANCELED]: {
    label: "Cancelado",
    bg: "#FFE1E1",
    color: "#A30000",
  },
};

export const DEFAULT_ORDER_STATUS_CONFIG: OrderStatusStyle = {
  label: "Desconhecido",
  bg: "#EEE",
  color: "#333",
};

export interface OrderFilterOption {
  key: "all" | OrderStatus;
  label: string;
}

export const ORDER_FILTER_OPTIONS: readonly OrderFilterOption[] = [
  { key: "all", label: "Todos" },
  { key: ORDER_STATUS.IN_PROGRESS, label: "Em andamento" },
  { key: ORDER_STATUS.COMPLETED, label: "Concluídos" },
  { key: ORDER_STATUS.CANCELED, label: "Cancelados" },
];

export interface PaymentMethodOption {
  id: PaymentMethodId;
  label: string;
  icon?: string;
  isWallet?: boolean;
  isPix?: boolean;
}

export const PAYMENT_METHODS: readonly PaymentMethodOption[] = [
  { id: "wallet", label: "Dinheiro na carteira", icon: "wallet-outline", isWallet: true },
  { id: "pix", label: "Pix", isPix: true },
  { id: "money", label: "Dinheiro", icon: "cash-outline" },
  { id: "card", label: "Cartão", icon: "card-outline" },
];

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  wallet: "Carteira",
  pix: "Pix",
  money: "Dinheiro",
  card: "Cartão",
};

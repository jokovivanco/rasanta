export type OrderStatus =
  | "Completed"
  | "Processing"
  | "Need to Process"
  | "Cancelled"
  | "Pending";

export type PaymentStatus = "Paid" | "Unpaid" | "Pending";

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  customer: string;
  payment: PaymentStatus;
  delivery: string;
  amount: number;
  status: OrderStatus;
}

export interface OrderListParams {
  cursor?: number;
  limit?: number;
  search?: string;
  sortBy?: keyof Order;
  sortOrder?: "asc" | "desc";
}

export interface OrderListResponse {
  data: Order[];
  nextCursor: number | null;
  hasMore: boolean;
}

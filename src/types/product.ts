export interface Product {
  id: string;
  storeId: string;
  title: string;
  price: number;
  store: string;
  variant: string;
}

export interface ProductListParams {
  cursor?: number;
  limit?: number;
  search?: string;
  sortBy?: keyof Product;
  sortOrder?: "asc" | "desc";
}

export interface ProductListResponse {
  data: Product[];
  nextCursor: number | null;
  hasMore: boolean;
}

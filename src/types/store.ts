export interface Store {
  id: string;
  storeId: string;
  name: string;
  source: "Individual" | "Shopify";
  storeUrl: string;
}

export interface StoreListParams {
  cursor?: number;
  limit?: number;
  search?: string;
  sortBy?: keyof Store;
  sortOrder?: "asc" | "desc";
}

export interface StoreListResponse {
  data: Store[];
  nextCursor: number | null;
  hasMore: boolean;
}

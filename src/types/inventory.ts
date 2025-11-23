export interface Inventory {
  id: string;
  inventoryId: string;
  product: string;
  variant: string;
  stock: number;
}

export interface InventoryListParams {
  cursor?: number;
  limit?: number;
  search?: string;
  sortBy?: keyof Inventory;
  sortOrder?: "asc" | "desc";
}

export interface InventoryListResponse {
  data: Inventory[];
  nextCursor: number | null;
  hasMore: boolean;
}

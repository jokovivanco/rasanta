import type {
  Inventory,
  InventoryListParams,
  InventoryListResponse,
} from "@/types/inventory";

const DUMMY_INVENTORIES: Inventory[] = [
  {
    id: "1",
    inventoryId: "str_0001-A01",
    product: "Candle 421",
    variant: "-",
    stock: 857,
  },
  {
    id: "2",
    inventoryId: "spy_9021-B02",
    product: "Scented Candle",
    variant: "Small",
    stock: 234,
  },
  {
    id: "3",
    inventoryId: "spy_9021-C03",
    product: "Scented Candle",
    variant: "Big",
    stock: 456,
  },
  {
    id: "4",
    inventoryId: "spy_9021-D04",
    product: "Scented Candle",
    variant: "Huge",
    stock: 123,
  },
  {
    id: "5",
    inventoryId: "spy_0007-E05",
    product: "Tealight Candle",
    variant: "Red",
    stock: 789,
  },
  {
    id: "6",
    inventoryId: "spy_0007-F06",
    product: "Tealight Candle",
    variant: "Soft",
    stock: 345,
  },
  {
    id: "7",
    inventoryId: "spy_0007-G07",
    product: "Tealight Candle",
    variant: "XL - Red",
    stock: 567,
  },
  {
    id: "8",
    inventoryId: "spy_1776-I09",
    product: "Lollipop",
    variant: "Luxury",
    stock: 890,
  },
  {
    id: "9",
    inventoryId: "spy_1776-K11",
    product: "Jaw Breaker",
    variant: "Classic",
    stock: 234,
  },
  {
    id: "10",
    inventoryId: "spy_1776-L12",
    product: "Jelly Babies",
    variant: "Mixed",
    stock: 678,
  },
  {
    id: "11",
    inventoryId: "spy_1984-M13",
    product: "Ceramic Vase",
    variant: "White",
    stock: 156,
  },
  {
    id: "12",
    inventoryId: "spy_1984-N14",
    product: "Ceramic Vase",
    variant: "Blue",
    stock: 234,
  },
  {
    id: "13",
    inventoryId: "spy_1984-H08",
    product: "Ceramic Vase",
    variant: "Gold",
    stock: 89,
  },
  {
    id: "14",
    inventoryId: "spy_1492-J10",
    product: "Rose Parfum",
    variant: "50ml",
    stock: 445,
  },
  {
    id: "15",
    inventoryId: "spy_1492-O15",
    product: "Rose Parfum",
    variant: "100ml",
    stock: 223,
  },
  {
    id: "16",
    inventoryId: "spy_1492-P16",
    product: "Rose Parfum",
    variant: "150ml",
    stock: 112,
  },
  {
    id: "17",
    inventoryId: "str_0008-Q17",
    product: "Table Lamp",
    variant: "Gold",
    stock: 67,
  },
  {
    id: "18",
    inventoryId: "spy_2024-R18",
    product: "Wall Clock",
    variant: "Modern",
    stock: 345,
  },
  {
    id: "19",
    inventoryId: "str_0015-S19",
    product: "Throw Blanket",
    variant: "Gray",
    stock: 178,
  },
  {
    id: "20",
    inventoryId: "spy_3050-T20",
    product: "Plant Pot",
    variant: "Terracotta",
    stock: 456,
  },
];

export const fetchInventories = async (
  params: InventoryListParams,
): Promise<InventoryListResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  let filteredInventories = [...DUMMY_INVENTORIES];

  if (params.search) {
    const searchLower = params.search.toLowerCase();
    filteredInventories = filteredInventories.filter(
      (inventory) =>
        inventory.inventoryId.toLowerCase().includes(searchLower) ||
        inventory.product.toLowerCase().includes(searchLower) ||
        inventory.variant.toLowerCase().includes(searchLower) ||
        inventory.stock.toString().includes(searchLower),
    );
  }

  if (params.sortBy && params.sortOrder) {
    filteredInventories.sort((a, b) => {
      const aValue = a[params.sortBy!];
      const bValue = b[params.sortBy!];

      if (typeof aValue === "string" && typeof bValue === "string") {
        return params.sortOrder === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === "number" && typeof bValue === "number") {
        return params.sortOrder === "asc" ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });
  }

  const cursor = params.cursor ?? 0;
  const limit = params.limit ?? 10;
  const start = cursor;
  const end = start + limit;

  const paginatedInventories = filteredInventories.slice(start, end);
  const hasMore = end < filteredInventories.length;
  const nextCursor = hasMore ? end : null;

  return {
    data: paginatedInventories,
    nextCursor,
    hasMore,
  };
};

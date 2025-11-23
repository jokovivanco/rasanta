import type {
  Product,
  ProductListParams,
  ProductListResponse,
} from "@/types/product";

const DUMMY_PRODUCTS: Product[] = [
  {
    id: "1",
    storeId: "str_0001",
    title: "Candle 421",
    price: 25.99,
    store: "Rasanta",
    variant: "Vanilla",
  },
  {
    id: "2",
    storeId: "spy_9021",
    title: "Candle Light 422",
    price: 29.99,
    store: "Aris Candle",
    variant: "Lavender",
  },
  {
    id: "3",
    storeId: "spy_0007",
    title: "Wooden Shelf",
    price: 149.99,
    store: "Urban Shelf",
    variant: "Oak",
  },
  {
    id: "4",
    storeId: "spy_1776",
    title: "Cushion Set",
    price: 45.00,
    store: "Oasis Living",
    variant: "Blue",
  },
  {
    id: "5",
    storeId: "spy_1984",
    title: "Ceramic Vase",
    price: 35.50,
    store: "Kin Home",
    variant: "White",
  },
  {
    id: "6",
    storeId: "spy_1492",
    title: "Rose Parfum",
    price: 65.00,
    store: "Glow Parfums",
    variant: "50ml",
  },
  {
    id: "7",
    storeId: "str_0008",
    title: "Table Lamp",
    price: 85.00,
    store: "Bella Casa",
    variant: "Gold",
  },
  {
    id: "8",
    storeId: "spy_2024",
    title: "Wall Clock",
    price: 55.00,
    store: "Zenith Store",
    variant: "Modern",
  },
  {
    id: "9",
    storeId: "str_0015",
    title: "Throw Blanket",
    price: 40.00,
    store: "Harmony Hub",
    variant: "Gray",
  },
  {
    id: "10",
    storeId: "spy_3050",
    title: "Plant Pot",
    price: 22.50,
    store: "Radiant Goods",
    variant: "Terracotta",
  },
  {
    id: "11",
    storeId: "spy_4102",
    title: "Scented Candle",
    price: 18.99,
    store: "Blissful Market",
    variant: "Jasmine",
  },
  {
    id: "12",
    storeId: "str_0022",
    title: "Photo Frame",
    price: 15.00,
    store: "Cozy Corner",
    variant: "Wood",
  },
  {
    id: "13",
    storeId: "spy_5200",
    title: "Storage Basket",
    price: 32.00,
    store: "Echo Emporium",
    variant: "Woven",
  },
  {
    id: "14",
    storeId: "spy_6315",
    title: "Decorative Mirror",
    price: 95.00,
    store: "Vivid Ventures",
    variant: "Round",
  },
  {
    id: "15",
    storeId: "str_0030",
    title: "Jewelry Box",
    price: 48.00,
    store: "Nexus Boutique",
    variant: "Velvet",
  },
  {
    id: "16",
    storeId: "spy_7428",
    title: "Yoga Mat",
    price: 38.00,
    store: "Serene Space",
    variant: "Purple",
  },
  {
    id: "17",
    storeId: "spy_8541",
    title: "Canvas Art",
    price: 120.00,
    store: "Apex Atelier",
    variant: "Abstract",
  },
  {
    id: "18",
    storeId: "str_0045",
    title: "Tray Set",
    price: 42.00,
    store: "Prestige Plaza",
    variant: "Marble",
  },
  {
    id: "19",
    storeId: "spy_9654",
    title: "Silk Pillow",
    price: 58.00,
    store: "Luxe Lifestyle",
    variant: "Champagne",
  },
  {
    id: "20",
    storeId: "str_0052",
    title: "Essential Oil Set",
    price: 52.00,
    store: "Elite Essentials",
    variant: "Deluxe",
  },
];

export const fetchProducts = async (
  params: ProductListParams,
): Promise<ProductListResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  let filteredProducts = [...DUMMY_PRODUCTS];

  if (params.search) {
    const searchLower = params.search.toLowerCase();
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.storeId.toLowerCase().includes(searchLower) ||
        product.title.toLowerCase().includes(searchLower) ||
        product.store.toLowerCase().includes(searchLower) ||
        product.variant.toLowerCase().includes(searchLower) ||
        product.price.toString().includes(searchLower),
    );
  }

  if (params.sortBy && params.sortOrder) {
    filteredProducts.sort((a, b) => {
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

  const paginatedProducts = filteredProducts.slice(start, end);
  const hasMore = end < filteredProducts.length;
  const nextCursor = hasMore ? end : null;

  return {
    data: paginatedProducts,
    nextCursor,
    hasMore,
  };
};

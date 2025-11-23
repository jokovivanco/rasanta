import type { Store, StoreListParams, StoreListResponse } from "@/types/store";

const DUMMY_STORES: Store[] = [
  {
    id: "1",
    storeId: "str_0001",
    name: "Rasanta",
    source: "Individual",
    storeUrl: "https://rasanta.com",
  },
  {
    id: "2",
    storeId: "spy_9021",
    name: "Aris Candle",
    source: "Shopify",
    storeUrl: "https://ariscandle.myshopify.com",
  },
  {
    id: "3",
    storeId: "spy_0007",
    name: "Urban Shelf",
    source: "Shopify",
    storeUrl: "https://urbanshelf.myshopify.com",
  },
  {
    id: "4",
    storeId: "spy_1776",
    name: "Oasis Living",
    source: "Shopify",
    storeUrl: "https://oasisliving.myshopify.com",
  },
  {
    id: "5",
    storeId: "spy_1984",
    name: "Kin Home",
    source: "Shopify",
    storeUrl: "https://kinhome.myshopify.com",
  },
  {
    id: "6",
    storeId: "spy_1492",
    name: "Glow Parfums",
    source: "Shopify",
    storeUrl: "https://glowparfums.myshopify.com",
  },
  {
    id: "7",
    storeId: "str_0008",
    name: "Bella Casa",
    source: "Individual",
    storeUrl: "https://bellacasa.com",
  },
  {
    id: "8",
    storeId: "spy_2024",
    name: "Zenith Store",
    source: "Shopify",
    storeUrl: "https://zenithstore.myshopify.com",
  },
  {
    id: "9",
    storeId: "str_0015",
    name: "Harmony Hub",
    source: "Individual",
    storeUrl: "https://harmonyhub.com",
  },
  {
    id: "10",
    storeId: "spy_3050",
    name: "Radiant Goods",
    source: "Shopify",
    storeUrl: "https://radiantgoods.myshopify.com",
  },
  {
    id: "11",
    storeId: "spy_4102",
    name: "Blissful Market",
    source: "Shopify",
    storeUrl: "https://blissfulmarket.myshopify.com",
  },
  {
    id: "12",
    storeId: "str_0022",
    name: "Cozy Corner",
    source: "Individual",
    storeUrl: "https://cozycorner.com",
  },
  {
    id: "13",
    storeId: "spy_5200",
    name: "Echo Emporium",
    source: "Shopify",
    storeUrl: "https://echoemporium.myshopify.com",
  },
  {
    id: "14",
    storeId: "spy_6315",
    name: "Vivid Ventures",
    source: "Shopify",
    storeUrl: "https://vividventures.myshopify.com",
  },
  {
    id: "15",
    storeId: "str_0030",
    name: "Nexus Boutique",
    source: "Individual",
    storeUrl: "https://nexusboutique.com",
  },
  {
    id: "16",
    storeId: "spy_7428",
    name: "Serene Space",
    source: "Shopify",
    storeUrl: "https://serenespace.myshopify.com",
  },
  {
    id: "17",
    storeId: "spy_8541",
    name: "Apex Atelier",
    source: "Shopify",
    storeUrl: "https://apexatelier.myshopify.com",
  },
  {
    id: "18",
    storeId: "str_0045",
    name: "Prestige Plaza",
    source: "Individual",
    storeUrl: "https://prestigeplaza.com",
  },
  {
    id: "19",
    storeId: "spy_9654",
    name: "Luxe Lifestyle",
    source: "Shopify",
    storeUrl: "https://luxelifestyle.myshopify.com",
  },
  {
    id: "20",
    storeId: "str_0052",
    name: "Elite Essentials",
    source: "Individual",
    storeUrl: "https://eliteessentials.com",
  },
];

export const fetchStores = async (
  params: StoreListParams,
): Promise<StoreListResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  let filteredStores = [...DUMMY_STORES];

  if (params.search) {
    const searchLower = params.search.toLowerCase();
    filteredStores = filteredStores.filter(
      (store) =>
        store.storeId.toLowerCase().includes(searchLower) ||
        store.name.toLowerCase().includes(searchLower) ||
        store.source.toLowerCase().includes(searchLower) ||
        store.storeUrl.toLowerCase().includes(searchLower),
    );
  }

  if (params.sortBy && params.sortOrder) {
    filteredStores.sort((a, b) => {
      const aValue = a[params.sortBy!];
      const bValue = b[params.sortBy!];

      if (typeof aValue === "string" && typeof bValue === "string") {
        return params.sortOrder === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return 0;
    });
  }

  const cursor = params.cursor ?? 0;
  const limit = params.limit ?? 10;
  const start = cursor;
  const end = start + limit;

  const paginatedStores = filteredStores.slice(start, end);
  const hasMore = end < filteredStores.length;
  const nextCursor = hasMore ? end : null;

  return {
    data: paginatedStores,
    nextCursor,
    hasMore,
  };
};

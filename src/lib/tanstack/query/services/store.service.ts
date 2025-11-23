import type { Store, StoreListParams, StoreListResponse } from "@/types/store";

const DUMMY_STORES: Store[] = [
  {
    id: "1",
    storeId: "str_0001",
    name: "Rasanta",
    source: "Individual",
    address: "123 Main Street",
    city: "Jakarta",
    province: "DKI Jakarta",
    postalCode: "12345",
    phone: "+62 812-3456-7890",
  },
  {
    id: "2",
    storeId: "spy_9021",
    name: "Aris Candle",
    source: "Shopify",
    address: "456 Oak Avenue",
    city: "Bandung",
    province: "Jawa Barat",
    postalCode: "40123",
    phone: "+62 813-9876-5432",
  },
  {
    id: "3",
    storeId: "spy_0007",
    name: "Urban Shelf",
    source: "Shopify",
    address: "789 Pine Road",
    city: "Surabaya",
    province: "Jawa Timur",
    postalCode: "60234",
    phone: "+62 815-1234-5678",
  },
  {
    id: "4",
    storeId: "spy_1776",
    name: "Oasis Living",
    source: "Shopify",
    address: "321 Elm Street",
    city: "Yogyakarta",
    province: "DI Yogyakarta",
    postalCode: "55281",
    phone: "+62 822-8765-4321",
  },
  {
    id: "5",
    storeId: "spy_1984",
    name: "Kin Home",
    source: "Shopify",
    address: "654 Cedar Lane",
    city: "Semarang",
    province: "Jawa Tengah",
    postalCode: "50123",
    phone: "+62 856-2345-6789",
  },
  {
    id: "6",
    storeId: "spy_1492",
    name: "Glow Parfums",
    source: "Shopify",
    address: "987 Maple Drive",
    city: "Malang",
    province: "Jawa Timur",
    postalCode: "65145",
    phone: "+62 857-3456-7890",
  },
  {
    id: "7",
    storeId: "str_0008",
    name: "Bella Casa",
    source: "Individual",
    address: "147 Birch Boulevard",
    city: "Denpasar",
    province: "Bali",
    postalCode: "80234",
    phone: "+62 858-4567-8901",
  },
  {
    id: "8",
    storeId: "spy_2024",
    name: "Zenith Store",
    source: "Shopify",
    address: "258 Willow Way",
    city: "Medan",
    province: "Sumatera Utara",
    postalCode: "20123",
    phone: "+62 821-5678-9012",
  },
  {
    id: "9",
    storeId: "str_0015",
    name: "Harmony Hub",
    source: "Individual",
    address: "369 Spruce Street",
    city: "Palembang",
    province: "Sumatera Selatan",
    postalCode: "30145",
    phone: "+62 823-6789-0123",
  },
  {
    id: "10",
    storeId: "spy_3050",
    name: "Radiant Goods",
    source: "Shopify",
    address: "741 Poplar Place",
    city: "Makassar",
    province: "Sulawesi Selatan",
    postalCode: "90234",
    phone: "+62 852-7890-1234",
  },
  {
    id: "11",
    storeId: "spy_4102",
    name: "Blissful Market",
    source: "Shopify",
    address: "852 Redwood Road",
    city: "Batam",
    province: "Kepulauan Riau",
    postalCode: "29432",
    phone: "+62 853-8901-2345",
  },
  {
    id: "12",
    storeId: "str_0022",
    name: "Cozy Corner",
    source: "Individual",
    address: "963 Walnut Way",
    city: "Balikpapan",
    province: "Kalimantan Timur",
    postalCode: "76123",
    phone: "+62 854-9012-3456",
  },
  {
    id: "13",
    storeId: "spy_5200",
    name: "Echo Emporium",
    source: "Shopify",
    address: "159 Cherry Circle",
    city: "Pontianak",
    province: "Kalimantan Barat",
    postalCode: "78234",
    phone: "+62 877-0123-4567",
  },
  {
    id: "14",
    storeId: "spy_6315",
    name: "Vivid Ventures",
    source: "Shopify",
    address: "753 Aspen Avenue",
    city: "Manado",
    province: "Sulawesi Utara",
    postalCode: "95123",
    phone: "+62 878-1234-5678",
  },
  {
    id: "15",
    storeId: "str_0030",
    name: "Nexus Boutique",
    source: "Individual",
    address: "864 Hickory Hill",
    city: "Banjarmasin",
    province: "Kalimantan Selatan",
    postalCode: "70234",
    phone: "+62 879-2345-6789",
  },
  {
    id: "16",
    storeId: "spy_7428",
    name: "Serene Space",
    source: "Shopify",
    address: "975 Chestnut Court",
    city: "Pekanbaru",
    province: "Riau",
    postalCode: "28123",
    phone: "+62 881-3456-7890",
  },
  {
    id: "17",
    storeId: "spy_8541",
    name: "Apex Atelier",
    source: "Shopify",
    address: "246 Dogwood Drive",
    city: "Padang",
    province: "Sumatera Barat",
    postalCode: "25123",
    phone: "+62 882-4567-8901",
  },
  {
    id: "18",
    storeId: "str_0045",
    name: "Prestige Plaza",
    source: "Individual",
    address: "135 Sycamore Street",
    city: "Samarinda",
    province: "Kalimantan Timur",
    postalCode: "75234",
    phone: "+62 883-5678-9012",
  },
  {
    id: "19",
    storeId: "spy_9654",
    name: "Luxe Lifestyle",
    source: "Shopify",
    address: "579 Magnolia Manor",
    city: "Jambi",
    province: "Jambi",
    postalCode: "36123",
    phone: "+62 884-6789-0123",
  },
  {
    id: "20",
    storeId: "str_0052",
    name: "Elite Essentials",
    source: "Individual",
    address: "680 Beech Boulevard",
    city: "Cirebon",
    province: "Jawa Barat",
    postalCode: "45123",
    phone: "+62 885-7890-1234",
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
        store.address.toLowerCase().includes(searchLower) ||
        store.city.toLowerCase().includes(searchLower) ||
        store.province.toLowerCase().includes(searchLower) ||
        store.postalCode.toLowerCase().includes(searchLower) ||
        store.phone.toLowerCase().includes(searchLower),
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

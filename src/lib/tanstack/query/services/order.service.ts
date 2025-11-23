import type {
  Order,
  OrderListParams,
  OrderListResponse,
} from "@/types/order";

const DUMMY_ORDERS: Order[] = [
  {
    id: "1",
    orderNumber: "str_0001",
    date: "2024/08/04 18:22",
    customer: "Hans Alfred",
    payment: "Paid",
    delivery: "Nationwide",
    amount: 145,
    status: "Completed",
  },
  {
    id: "2",
    orderNumber: "spy_9021",
    date: "2024/04/01 07:53",
    customer: "Markus Salim",
    payment: "Unpaid",
    delivery: "SpeedEx",
    amount: 256,
    status: "Processing",
  },
  {
    id: "3",
    orderNumber: "spy_0007",
    date: "2024/09/22 09:39",
    customer: "Dewi Octavia",
    payment: "Paid",
    delivery: "Nationwide",
    amount: 112,
    status: "Completed",
  },
  {
    id: "4",
    orderNumber: "spy_1776",
    date: "2024/11/18 23:01",
    customer: "Yosef Geralt",
    payment: "Pending",
    delivery: "JNE",
    amount: 345,
    status: "Need to Process",
  },
  {
    id: "5",
    orderNumber: "spy_1984",
    date: "2024/06/15 15:47",
    customer: "Nadia Hasan",
    payment: "Paid",
    delivery: "Si Cepat",
    amount: 234,
    status: "Completed",
  },
  {
    id: "6",
    orderNumber: "spy_1492",
    date: "2024/02/29 03:16",
    customer: "Lisa Chen",
    payment: "Paid",
    delivery: "Nationwide",
    amount: 189,
    status: "Processing",
  },
  {
    id: "7",
    orderNumber: "str_0008",
    date: "2024/07/10 11:30",
    customer: "Ahmad Rizki",
    payment: "Paid",
    delivery: "SpeedEx",
    amount: 456,
    status: "Completed",
  },
  {
    id: "8",
    orderNumber: "spy_2024",
    date: "2024/03/15 14:25",
    customer: "Sarah Johnson",
    payment: "Unpaid",
    delivery: "JNE",
    amount: 321,
    status: "Cancelled",
  },
  {
    id: "9",
    orderNumber: "str_0015",
    date: "2024/05/20 16:45",
    customer: "Michael Smith",
    payment: "Pending",
    delivery: "Nationwide",
    amount: 278,
    status: "Processing",
  },
  {
    id: "10",
    orderNumber: "spy_3050",
    date: "2024/10/05 08:15",
    customer: "Siti Nurhaliza",
    payment: "Paid",
    delivery: "Si Cepat",
    amount: 567,
    status: "Completed",
  },
  {
    id: "11",
    orderNumber: "spy_4102",
    date: "2024/01/12 19:30",
    customer: "David Lee",
    payment: "Unpaid",
    delivery: "SpeedEx",
    amount: 198,
    status: "Need to Process",
  },
  {
    id: "12",
    orderNumber: "str_0022",
    date: "2024/08/28 12:40",
    customer: "Emma Wilson",
    payment: "Paid",
    delivery: "Nationwide",
    amount: 412,
    status: "Completed",
  },
  {
    id: "13",
    orderNumber: "spy_5200",
    date: "2024/04/18 10:20",
    customer: "Budi Santoso",
    payment: "Paid",
    delivery: "JNE",
    amount: 289,
    status: "Processing",
  },
  {
    id: "14",
    orderNumber: "spy_6315",
    date: "2024/09/07 17:55",
    customer: "Jennifer Brown",
    payment: "Paid",
    delivery: "SpeedEx",
    amount: 523,
    status: "Completed",
  },
  {
    id: "15",
    orderNumber: "str_0030",
    date: "2024/02/14 13:10",
    customer: "Rina Kusuma",
    payment: "Pending",
    delivery: "Nationwide",
    amount: 167,
    status: "Pending",
  },
  {
    id: "16",
    orderNumber: "spy_7428",
    date: "2024/06/30 09:25",
    customer: "James Anderson",
    payment: "Paid",
    delivery: "Si Cepat",
    amount: 398,
    status: "Completed",
  },
  {
    id: "17",
    orderNumber: "spy_8541",
    date: "2024/11/02 15:05",
    customer: "Putri Ananda",
    payment: "Unpaid",
    delivery: "JNE",
    amount: 445,
    status: "Processing",
  },
  {
    id: "18",
    orderNumber: "str_0045",
    date: "2024/03/25 11:50",
    customer: "Robert Taylor",
    payment: "Pending",
    delivery: "Nationwide",
    amount: 212,
    status: "Need to Process",
  },
  {
    id: "19",
    orderNumber: "spy_9654",
    date: "2024/07/19 14:35",
    customer: "Ani Wijaya",
    payment: "Paid",
    delivery: "SpeedEx",
    amount: 378,
    status: "Completed",
  },
  {
    id: "20",
    orderNumber: "str_0052",
    date: "2024/05/08 16:20",
    customer: "Daniel Martinez",
    payment: "Paid",
    delivery: "Si Cepat",
    amount: 501,
    status: "Processing",
  },
];

export const fetchOrders = async (
  params: OrderListParams,
): Promise<OrderListResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  let filteredOrders = [...DUMMY_ORDERS];

  if (params.search) {
    const searchLower = params.search.toLowerCase();
    filteredOrders = filteredOrders.filter(
      (order) =>
        order.orderNumber.toLowerCase().includes(searchLower) ||
        order.customer.toLowerCase().includes(searchLower) ||
        order.date.toLowerCase().includes(searchLower) ||
        order.payment.toLowerCase().includes(searchLower) ||
        order.delivery.toLowerCase().includes(searchLower) ||
        order.status.toLowerCase().includes(searchLower) ||
        order.amount.toString().includes(searchLower),
    );
  }

  if (params.sortBy && params.sortOrder) {
    filteredOrders.sort((a, b) => {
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

  const paginatedOrders = filteredOrders.slice(start, end);
  const hasMore = end < filteredOrders.length;
  const nextCursor = hasMore ? end : null;

  return {
    data: paginatedOrders,
    nextCursor,
    hasMore,
  };
};

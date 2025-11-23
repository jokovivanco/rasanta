import { createFileRoute } from "@tanstack/react-router";
import { useInfiniteQuery } from "@tanstack/react-query";
import { type ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { DataTable, DataTableColumnHeader } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";
import { orderKeys } from "@/lib/tanstack/query/keys";
import { fetchOrders } from "@/lib/tanstack/query/services";
import type { Order, OrderStatus, PaymentStatus } from "@/types/order";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/orders")({
  component: RouteComponent,
});

const statusStyles: Record<
  OrderStatus,
  { bg: string; text: string }
> = {
  Completed: {
    bg: "bg-green-100",
    text: "text-green-600",
  },
  Processing: {
    bg: "bg-blue-100",
    text: "text-blue-700",
  },
  "Need to Process": {
    bg: "bg-amber-100",
    text: "text-amber-600",
  },
  Cancelled: {
    bg: "bg-red-100",
    text: "text-red-700",
  },
  Pending: {
    bg: "bg-gray-100",
    text: "text-gray-600",
  },
};

const paymentStyles: Record<
  PaymentStatus,
  { bg: string; text: string }
> = {
  Paid: {
    bg: "bg-green-100",
    text: "text-green-600",
  },
  Unpaid: {
    bg: "bg-amber-100",
    text: "text-amber-600",
  },
  Pending: {
    bg: "bg-blue-100",
    text: "text-blue-700",
  },
};

function RouteComponent() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<keyof Order | undefined>();
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const debouncedSearch = useDebounce(search, 500);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: orderKeys.list({
        search: debouncedSearch,
        sortBy,
        sortOrder,
      }),
      queryFn: ({ pageParam }) =>
        fetchOrders({
          cursor: pageParam,
          limit: 10,
          search: debouncedSearch,
          sortBy,
          sortOrder,
        }),
      initialPageParam: 0,
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    });

  const flattenedData = useMemo(
    () => data?.pages.flatMap((page) => page.data) ?? [],
    [data]
  );

  const columns: ColumnDef<Order>[] = useMemo(
    () => [
      {
        accessorKey: "orderNumber",
        header: () => <DataTableColumnHeader title="Order Number" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.orderNumber}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "date",
        header: () => <DataTableColumnHeader title="Date" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.date}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "customer",
        header: () => <DataTableColumnHeader title="Customer" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.customer}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "payment",
        header: () => <DataTableColumnHeader title="Payment" />,
        cell: ({ row }) => {
          const payment = row.original.payment;
          const style = paymentStyles[payment];
          return (
            <div className="flex justify-center">
              <span
                className={cn(
                  "inline-flex h-9 items-center justify-center rounded-full px-4 text-base font-normal",
                  style.bg,
                  style.text
                )}
              >
                {payment}
              </span>
            </div>
          );
        },
        enableSorting: true,
      },
      {
        accessorKey: "delivery",
        header: () => <DataTableColumnHeader title="Delivery" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.delivery}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "amount",
        header: () => <DataTableColumnHeader title="Amount" />,
        cell: ({ row }) => (
          <div className="flex items-center justify-end gap-1">
            <span className="font-normal">€</span>
            <span className="font-normal">{row.original.amount}</span>
          </div>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "status",
        header: () => <DataTableColumnHeader title="Status" />,
        cell: ({ row }) => {
          const status = row.original.status;
          const style = statusStyles[status];
          return (
            <div className="flex justify-center">
              <span
                className={cn(
                  "inline-flex h-9 items-center justify-center rounded-full px-4 text-base font-normal",
                  style.bg,
                  style.text
                )}
              >
                {status}
              </span>
            </div>
          );
        },
        enableSorting: true,
      },
      {
        id: "actions",
        header: () => <DataTableColumnHeader title="Action" />,
        cell: () => (
          <div className="flex justify-center">
            <Button variant="ghost" size="sm" className="size-9 p-0">
              <MoreHorizontal className="size-4" />
            </Button>
          </div>
        ),
        enableSorting: false,
      },
    ],
    []
  );

  const handleSortingChange = (sorting: { id: string; desc: boolean }[]) => {
    if (sorting.length > 0) {
      const sort = sorting[0];
      setSortBy(sort.id as keyof Order);
      setSortOrder(sort.desc ? "desc" : "asc");
    } else {
      setSortBy(undefined);
      setSortOrder("asc");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-5">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-2 top-1/2 size-4 -translate-y-1/2 text-slate-400 opacity-50" />
          <Input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border-2 border-slate-300 bg-slate-50 py-2.5 pl-8 pr-3 text-sm placeholder:text-slate-400 placeholder:opacity-50"
          />
        </div>
        <Button className="flex items-center gap-1 rounded-lg bg-slate-800 px-4 py-3 text-lg hover:bg-slate-700">
          <Plus className="size-5" />
          Create Orders
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={flattenedData}
        isLoading={isLoading}
        onSortingChange={handleSortingChange}
        onLoadMore={fetchNextPage}
        hasMore={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
      />
    </div>
  );
}

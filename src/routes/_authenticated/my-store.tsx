import { createFileRoute } from "@tanstack/react-router";
import { useInfiniteQuery } from "@tanstack/react-query";
import { type ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { DataTable, DataTableColumnHeader } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";
import { storeKeys } from "@/lib/tanstack/query/keys";
import { fetchStores } from "@/lib/tanstack/query/services";
import type { Store } from "@/types/store";

export const Route = createFileRoute("/_authenticated/my-store")({
  component: RouteComponent,
});

function RouteComponent() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<keyof Store | undefined>();
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const debouncedSearch = useDebounce(search, 500);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: storeKeys.list({ search: debouncedSearch, sortBy, sortOrder }),
    queryFn: ({ pageParam }) =>
      fetchStores({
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
    [data],
  );

  const columns: ColumnDef<Store>[] = useMemo(
    () => [
      {
        accessorKey: "storeId",
        header: () => <DataTableColumnHeader title="Store ID" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.storeId}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "name",
        header: () => <DataTableColumnHeader title="Name" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.name}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "source",
        header: () => <DataTableColumnHeader title="Source" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.source}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "address",
        header: () => <DataTableColumnHeader title="Address" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.address}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "city",
        header: () => <DataTableColumnHeader title="City" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.city}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "province",
        header: () => <DataTableColumnHeader title="Province" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.province}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "postalCode",
        header: () => <DataTableColumnHeader title="Postal Code" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.postalCode}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "phone",
        header: () => <DataTableColumnHeader title="Phone" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.phone}</span>
        ),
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
    [],
  );

  const handleSortingChange = (sorting: { id: string; desc: boolean }[]) => {
    if (sorting.length > 0) {
      const sort = sorting[0];
      setSortBy(sort.id as keyof Store);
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
          Add Store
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

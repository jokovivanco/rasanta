import { createFileRoute } from "@tanstack/react-router";
import { useInfiniteQuery } from "@tanstack/react-query";
import { type ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { DataTable, DataTableColumnHeader } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";
import { productKeys } from "@/lib/tanstack/query/keys";
import { fetchProducts } from "@/lib/tanstack/query/services";
import type { Product } from "@/types/product";
import { SelectStoreDialog } from "@/components/dialogs/select-store-dialog";

export const Route = createFileRoute("/_authenticated/products/")({
  component: RouteComponent,
});

function RouteComponent() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<keyof Product | undefined>();
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [isSelectStoreOpen, setIsSelectStoreOpen] = useState(false);

  const debouncedSearch = useDebounce(search, 500);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: productKeys.list({
        search: debouncedSearch,
        sortBy,
        sortOrder,
      }),
      queryFn: ({ pageParam }) =>
        fetchProducts({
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

  const columns: ColumnDef<Product>[] = useMemo(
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
        accessorKey: "title",
        header: () => <DataTableColumnHeader title="Title" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.title}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "price",
        header: () => <DataTableColumnHeader title="Price" />,
        cell: ({ row }) => (
          <span className="font-normal">€{row.original.price.toFixed(2)}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "store",
        header: () => <DataTableColumnHeader title="Store" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.store}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "variant",
        header: () => <DataTableColumnHeader title="Variant" />,
        cell: ({ row }) => (
          <span className="font-normal">{row.original.variant}</span>
        ),
        enableSorting: true,
      },
      {
        id: "actions",
        header: () => <DataTableColumnHeader title="Action" />,
        cell: () => (
          <div className="flex justify-start">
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
      setSortBy(sort.id as keyof Product);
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
        <Button
          onClick={() => setIsSelectStoreOpen(true)}
          className="flex items-center gap-1 rounded-lg bg-slate-800 px-4 py-3 text-lg hover:bg-slate-700"
        >
          <Plus className="size-5" />
          Add Product
        </Button>
      </div>

      <SelectStoreDialog
        open={isSelectStoreOpen}
        onOpenChange={setIsSelectStoreOpen}
      />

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

"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  MoreHorizontal,
  Eye,
  Check,
  X as XIcon,
  MapPin,
  Wrench,
} from "lucide-react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/shared/loading";
import EmptyState from "@/components/shared/empty-state";
import PrivateRoute from "@/components/shared/private-route";
import {
  useChangeProviderStatusMutation,
  useGetProvidersQuery,
} from "@/lib/redux/api";
import type { ProviderProfileType, ProviderStatus } from "@/lib/data-types";
import { toast } from "react-toastify";
import { getMutationError } from "@/lib/utils";

const statusStyles: Record<ProviderStatus, string> = {
  PENDING:
    "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400",
  VERIFIED:
    "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400",
  REJECTED: "bg-destructive/10 text-destructive border-destructive/20",
  SUSPENDED: "bg-muted text-muted-foreground border-border",
};

function StatusBadge({ status }: { status: ProviderStatus }) {
  return (
    <Badge
      variant="outline"
      className={`${statusStyles[status]} capitalize font-medium`}
    >
      {status.toLowerCase()}
    </Badge>
  );
}

function UserInfo({ userId }: { userId: ProviderProfileType["userId"] }) {
  if (typeof userId === "string") {
    return <span className="text-xs text-muted-foreground">{userId}</span>;
  }
  return (
    <div className="flex items-center gap-2">
      <Avatar className="h-8 w-8">
        <AvatarImage src={userId.avatar} alt={userId.name} />
        <AvatarFallback className="bg-muted text-xs">
          {userId.name?.charAt(0).toUpperCase() ?? "?"}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{userId.name}</p>
        <p className="truncate text-xs text-muted-foreground">{userId.email}</p>
      </div>
    </div>
  );
}

const ProvidersPage = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState<string>("");
  const [city, setCity] = useState("");
  const [debouncedCity, setDebouncedCity] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // debounce search and city
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedCity(city), 400);
    return () => clearTimeout(t);
  }, [city]);

  // reset to first page when filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, status, debouncedCity, sortBy, sortOrder, limit]);

  const { data, isLoading, isFetching } = useGetProvidersQuery({
    page,
    limit,
    search: debouncedSearch || undefined,
    status: status || undefined,
    city: debouncedCity || undefined,
    sortBy,
    sortOrder,
  });
  const [changeStatus, { isLoading: isChangingStatus }] =
    useChangeProviderStatusMutation();

  const providers = data?.data.data ?? [];
  const total = data?.data.total ?? 0;
  const pages = data?.data.pages ?? 1;

  const handleStatusChange = async (
    providerId: string,
    status: ProviderStatus,
  ) => {
    try {
      const res = await changeStatus({ providerId, status }).unwrap();
      toast.success(
        res.message || `Provider marked as ${status.toLowerCase()}`,
      );
    } catch (err) {
      toast.error(getMutationError(err));
    }
  };

  const columns = useMemo<ColumnDef<ProviderProfileType>[]>(
    () => [
      {
        accessorKey: "userId",
        header: "Provider",
        cell: ({ row }) => <UserInfo userId={row.original.userId} />,
      },
      {
        accessorKey: "city",
        header: "Location",
        cell: ({ row }) => (
          <div className="flex items-center gap-1.5 text-sm">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
            {row.original.city}
          </div>
        ),
      },
      {
        accessorKey: "skills",
        header: "Skills",
        cell: ({ row }) => (
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Wrench className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate max-w-40">
              {row.original.skills.slice(0, 2).join(", ")}
              {row.original.skills.length > 2 &&
                ` +${row.original.skills.length - 2}`}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "experienceYears",
        header: ({ column }) => (
          <button
            className="inline-flex items-center gap-1 text-xs font-medium"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Exp. <ChevronsUpDown className="h-3.5 w-3.5" />
          </button>
        ),
        cell: ({ row }) => (
          <span className="text-sm">{row.original.experienceYears} yrs</span>
        ),
      },
      {
        accessorKey: "hourlyRate",
        header: "Rate",
        cell: ({ row }) => (
          <span className="text-sm font-medium">
            ৳{row.original.hourlyRate}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        id: "actions",
        cell: ({ row }) => {
          const p = row.original;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    aria-label="Actions"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                }
              ></DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>
                  <Eye className="mr-2 h-4 w-4" /> View details
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  disabled={p.status === "VERIFIED" || isChangingStatus}
                  className="text-emerald-600 focus:text-emerald-600"
                  onClick={() => handleStatusChange(p._id, "VERIFIED")}
                >
                  <Check className="mr-2 h-4 w-4" /> Verify
                </DropdownMenuItem>
                <DropdownMenuItem
                  disabled={p.status === "REJECTED" || isChangingStatus}
                  className="text-destructive focus:text-destructive"
                  onClick={() => handleStatusChange(p._id, "REJECTED")}
                >
                  <XIcon className="mr-2 h-4 w-4" /> Reject
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  disabled={p.status === "SUSPENDED" || isChangingStatus}
                  onClick={() => handleStatusChange(p._id, "SUSPENDED")}
                >
                  <XIcon className="mr-2 h-4 w-4" /> Suspend
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ],
    [],
  );

  const table = useReactTable({
    data: providers,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
  });

  const hasActiveFilters = !!debouncedSearch || !!status || !!debouncedCity;

  return (
    <PrivateRoute>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Providers</h1>
          <p className="text-sm text-muted-foreground">
            {total} provider{total === 1 ? "" : "s"} found
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by bio, skill, or NID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select
            value={status || "ALL"}
            onValueChange={(v) =>
              setStatus(v === "ALL" ? "" : (v || "")?.toString())
            }
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All statuses</SelectItem>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="VERIFIED">Verified</SelectItem>
              <SelectItem value="REJECTED">Rejected</SelectItem>
              <SelectItem value="SUSPENDED">Suspended</SelectItem>
            </SelectContent>
          </Select>

          <Input
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full sm:w-36"
          />

          <Select
            value={`${sortBy}:${sortOrder}`}
            onValueChange={(v) => {
              const [by, order] = v?.split(":") as [string, "asc" | "desc"];
              setSortBy(by);
              setSortOrder(order);
            }}
          >
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="createdAt:desc">Newest first</SelectItem>
              <SelectItem value="createdAt:asc">Oldest first</SelectItem>
              <SelectItem value="experienceYears:desc">
                Most experienced
              </SelectItem>
              <SelectItem value="hourlyRate:asc">Lowest rate</SelectItem>
              <SelectItem value="hourlyRate:desc">Highest rate</SelectItem>
              <SelectItem value="ratingAvg:desc">Top rated</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        {isLoading ? (
          <div className="space-y-2 rounded-xl border border-border/70 p-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : providers.length === 0 ? (
          <EmptyState
            title="No providers found"
            description={
              hasActiveFilters
                ? "Try adjusting your filters or search terms."
                : "No providers have applied yet."
            }
            action={
              hasActiveFilters
                ? {
                    label: "Clear filters",
                    onClick: () => {
                      setSearch("");
                      setStatus("");
                      setCity("");
                    },
                  }
                : undefined
            }
          />
        ) : (
          <div className="rounded-xl border border-border/70">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((hg) => (
                  <TableRow key={hg.id}>
                    {hg.headers.map((header) => (
                      <TableHead key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    className={isFetching ? "opacity-60" : ""}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Pagination */}
        {!isLoading && providers.length > 0 && (
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Rows per page:</span>
              <Select
                value={String(limit)}
                onValueChange={(v) => setLimit(Number(v))}
              >
                <SelectTrigger className="h-8 w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[5, 10, 20, 50].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">
                Page {page} of {pages}
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                aria-label="Previous page"
                className="h-8 w-8"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setPage((p) => Math.min(pages, p + 1))}
                disabled={page >= pages}
                aria-label="Next page"
                className="h-8 w-8"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </PrivateRoute>
  );
};

export default ProvidersPage;

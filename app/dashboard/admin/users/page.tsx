"use client";

import { useEffect, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  MoreHorizontal,
  ShieldBan,
  ShieldCheck,
  UserCog,
  Users as UsersIcon,
} from "lucide-react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { toast } from "react-toastify";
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
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/shared/loading";
import EmptyState from "@/components/shared/empty-state";
import { useGetUsersQuery } from "@/lib/redux/api";
import { getMutationError } from "@/lib/utils";
import type { UserRoleType, UserType } from "@/lib/data-types";

const roleStyles: Record<UserType["role"], string> = {
  CUSTOMER:
    "bg-blue-500/10 text-blue-600 border-blue-500/20 dark:text-blue-400",
  PROVIDER:
    "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400",
  ADMIN:
    "bg-violet-500/10 text-violet-600 border-violet-500/20 dark:text-violet-400",
};

function RoleBadge({ role }: { role: UserType["role"] }) {
  return (
    <Badge
      variant="outline"
      className={`${roleStyles[role]} capitalize font-medium`}
    >
      {role.toLowerCase()}
    </Badge>
  );
}

const UsersPage = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [role, setRole] = useState<string>("");
  const [blockedFilter, setBlockedFilter] = useState<string>("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Confirm-block dialog state
  const [pendingBlock, setPendingBlock] = useState<UserType | null>(null);

  const [pendingId, setPendingId] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, role, blockedFilter, sortBy, sortOrder, limit]);

  const { data, isLoading, isFetching } = useGetUsersQuery({
    page,
    limit,
    search: debouncedSearch || undefined,
    role: role as UserRoleType,
    // isBlocked: blockedFilter || undefined,
    sortBy,
    sortOrder,
  });

  //   const [changeRole] = useChangeUserRoleMutation();
  //   const [toggleBlock] = useToggleBlockUserMutation();

  const users = data?.data.data ?? [];
  const total = data?.data.total ?? 0;
  const pages = data?.data.pages ?? 1;

  const handleChangeRole = async (
    userId: string,
    newRole: UserType["role"],
  ) => {
    setPendingId(userId);
    // try {
    //   const res = await changeRole({ userId, role: newRole }).unwrap();
    //   toast.success(res.message || `Role changed to ${newRole.toLowerCase()}`);
    // } catch (err) {
    //   toast.error(getMutationError(err));
    // } finally {
    //   setPendingId(null);
    // }
  };

  const handleToggleBlock = async (user: UserType) => {
    setPendingId(user._id);
    // try {
    //   const res = await toggleBlock({
    //     userId: user._id,
    //     isBlocked: !user.isBlocked,
    //   }).unwrap();
    //   toast.success(
    //     res.message || (user.isBlocked ? "User unblocked" : "User blocked"),
    //   );
    // } catch (err) {
    //   toast.error(getMutationError(err));
    // } finally {
    //   setPendingId(null);
    //   setPendingBlock(null);
    // }
  };

  const columns: ColumnDef<UserType>[] = [
    {
      accessorKey: "name",
      header: "User",
      cell: ({ row }) => {
        const u = row.original;
        return (
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={u.avatar} alt={u.name} />
              <AvatarFallback className="bg-muted text-xs">
                {u.name?.charAt(0).toUpperCase() ?? "?"}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{u.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {u.email}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {row.original.email || "—"}
        </span>
      ),
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ row }) => <RoleBadge role={row.original.role} />,
    },
    {
      accessorKey: "isBlocked",
      header: "Status",
      cell: ({ row }) =>
        row.original.isBlocked ? (
          <Badge
            variant="outline"
            className="bg-destructive/10 text-destructive border-destructive/20"
          >
            Blocked
          </Badge>
        ) : (
          <Badge
            variant="outline"
            className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400"
          >
            Active
          </Badge>
        ),
    },
    {
      accessorKey: "createdAt",
      header: ({ column }) => (
        <button
          className="inline-flex items-center gap-1 text-xs font-medium"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Joined <ChevronsUpDown className="h-3.5 w-3.5" />
        </button>
      ),
      cell: ({ row }) => (
        <span className="text-xs text-muted-foreground">
          {new Date(row.original.createdAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const u = row.original;
        const busy = pendingId === u._id;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  aria-label="Actions"
                  disabled={busy}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              }
            ></DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
                  {u.email}
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />

              <DropdownMenuSub>
                <DropdownMenuSubTrigger disabled={busy}>
                  <UserCog className="mr-2 h-4 w-4" /> Change role
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  {(["CUSTOMER", "PROVIDER", "ADMIN"] as const).map((r) => (
                    <DropdownMenuItem
                      key={r}
                      disabled={u.role === r || busy}
                      onClick={() => handleChangeRole(u._id, r)}
                    >
                      <span className="capitalize">{r.toLowerCase()}</span>
                      {u.role === r && (
                        <span className="ml-auto text-xs text-muted-foreground">
                          current
                        </span>
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              <DropdownMenuSeparator />

              {u.isBlocked ? (
                <DropdownMenuItem
                  disabled={busy}
                  className="text-emerald-600 focus:text-emerald-600"
                  onClick={() => handleToggleBlock(u)}
                >
                  <ShieldCheck className="mr-2 h-4 w-4" /> Unblock user
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem
                  disabled={busy}
                  className="text-destructive focus:text-destructive"
                  onClick={() => setPendingBlock(u)}
                >
                  <ShieldBan className="mr-2 h-4 w-4" /> Block user
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
  });

  const hasActiveFilters = !!debouncedSearch || !!role || !!blockedFilter;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Users</h1>
        <p className="text-sm text-muted-foreground">
          {total} user{total === 1 ? "" : "s"} found
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select
          value={role || "ALL"}
          onValueChange={(v) => setRole(v === "ALL" ? "" : v || "")}
        >
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All roles</SelectItem>
            <SelectItem value="CUSTOMER">Customer</SelectItem>
            <SelectItem value="PROVIDER">Provider</SelectItem>
            <SelectItem value="ADMIN">Admin</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={blockedFilter || "ALL"}
          onValueChange={(v) => setBlockedFilter(v === "ALL" ? "" : v || "")}
        >
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All statuses</SelectItem>
            <SelectItem value="false">Active</SelectItem>
            <SelectItem value="true">Blocked</SelectItem>
          </SelectContent>
        </Select>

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
            <SelectItem value="name:asc">Name (A→Z)</SelectItem>
            <SelectItem value="name:desc">Name (Z→A)</SelectItem>
            <SelectItem value="email:asc">Email (A→Z)</SelectItem>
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
      ) : users.length === 0 ? (
        <EmptyState
          icon={<UsersIcon className="h-6 w-6" />}
          title="No users found"
          description={
            hasActiveFilters
              ? "Try adjusting your filters or search terms."
              : "No users match this view."
          }
          action={
            hasActiveFilters
              ? {
                  label: "Clear filters",
                  onClick: () => {
                    setSearch("");
                    setRole("");
                    setBlockedFilter("");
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
      {!isLoading && users.length > 0 && (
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

      {/* Confirm block dialog */}
      <AlertDialog
        open={!!pendingBlock}
        onOpenChange={(open) => !open && setPendingBlock(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Block this user?</AlertDialogTitle>
            <AlertDialogDescription>
              {pendingBlock?.name} ({pendingBlock?.email}) will no longer be
              able to sign in or use the platform. You can unblock them later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => pendingBlock && handleToggleBlock(pendingBlock)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Block user
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UsersPage;

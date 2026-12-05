import { RoleChanger } from "@/components/dashboard/admin/role-changer";
import { SimplePagination } from "@/components/dashboard/simple-pagination";
import { UserAvatar } from "@/components/layout/user-nav";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatTimestamp } from "@/lib/format";
import type { AdminUserRow, Paginated } from "@/types/booking";

const roleTone = { admin: "danger", owner: "info", customer: "secondary" } as const;

export function UsersTable({ data, currentUserId, query }: { data: Paginated<AdminUserRow>; currentUserId: string; query: Record<string, string | undefined> }) {
  const { items, meta } = data;
  return (
    <div className="space-y-4">
      <div className="hidden overflow-hidden rounded-xl border bg-card shadow-card md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="spec-label">User</TableHead>
              <TableHead className="spec-label">Email</TableHead>
              <TableHead className="spec-label">Role</TableHead>
              <TableHead className="spec-label">Registered</TableHead>
              <TableHead className="spec-label text-right">Change role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((u) => (
              <TableRow key={u.id}>
                <TableCell>
                  <span className="flex items-center gap-3">
                    <UserAvatar name={u.name} image={u.image} />
                    <span className="font-medium">{u.name}{u.id === currentUserId && <span className="ml-1 text-xs text-muted-foreground">(you)</span>}</span>
                  </span>
                </TableCell>
                <TableCell className="text-muted-foreground">{u.email}</TableCell>
                <TableCell><Badge variant={roleTone[u.role]} className="capitalize">{u.role}</Badge></TableCell>
                <TableCell className="whitespace-nowrap">{formatTimestamp(u.createdAt)}</TableCell>
                <TableCell><RoleChanger key={`${u.id}-${u.role}`} user={u} isSelf={u.id === currentUserId} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className="space-y-3 md:hidden">
        {items.map((u) => (
          <li key={u.id} className="space-y-3 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex items-center gap-3">
              <UserAvatar name={u.name} image={u.image} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{u.name}{u.id === currentUserId && " (you)"}</p>
                <p className="truncate text-xs text-muted-foreground">{u.email}</p>
              </div>
              <Badge variant={roleTone[u.role]} className="capitalize">{u.role}</Badge>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-dashed pt-3">
              <span className="text-xs text-muted-foreground">Joined {formatTimestamp(u.createdAt)}</span>
              <RoleChanger key={`${u.id}-${u.role}`} user={u} isSelf={u.id === currentUserId} />
            </div>
          </li>
        ))}
      </ul>

      <SimplePagination basePath="/dashboard/admin/users" page={meta.page} totalPages={meta.totalPages} query={query} />
    </div>
  );
}

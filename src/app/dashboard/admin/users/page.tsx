import { Suspense } from "react";
import type { Metadata } from "next";
import { Users } from "lucide-react";

import { ListFilters } from "@/components/dashboard/admin/list-filters";
import { UsersTable } from "@/components/dashboard/admin/users-table";
import { param, readPage } from "@/components/dashboard/simple-pagination";
import { ErrorState, PageHeader, RoleNotice, TableSkeleton } from "@/components/dashboard/states";
import { getUsers } from "@/lib/data/dashboard";
import { requireAuth } from "@/lib/session";

export const metadata: Metadata = { title: "All Users" };

const roleOptions = [
  { value: "customer", label: "Customers" },
  { value: "owner", label: "Owners" },
  { value: "admin", label: "Admins" },
];

export default function AllUsersPage({ searchParams }: PageProps<"/dashboard/admin/users">) {
  return (
    <>
      <PageHeader title="All Users" description="Everyone registered on the platform. Change roles to grant owner or admin access." />
      <Suspense fallback={null}>
        <ListFilters searchPlaceholder="Search by name or email" selects={[{ param: "role", label: "Roles", options: roleOptions }]} />
      </Suspense>
      <Suspense fallback={<TableSkeleton />}>
        <UsersList searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function UsersList({ searchParams }: Pick<PageProps<"/dashboard/admin/users">, "searchParams">) {
  const { token, role, session } = await requireAuth("/dashboard/admin/users");
  if (role !== "admin") return <RoleNotice role={role} needed="admin" />;

  const sp = await searchParams;
  const query = { search: param(sp.search), role: param(sp.role) };
  const data = await getUsers(token, { page: await readPage(searchParams), ...query }).catch(() => null);
  if (!data) return <ErrorState what="users" />;
  if (data.meta.total === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed bg-card py-14 text-center">
        <Users className="size-8 text-muted-foreground" aria-hidden />
        <p className="font-medium">No users match these filters</p>
      </div>
    );
  }
  return <UsersTable data={data} currentUserId={session.user.id} query={query} />;
}

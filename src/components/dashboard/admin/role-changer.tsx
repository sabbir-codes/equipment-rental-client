"use client";

import { useState } from "react";

import { ConfirmAction } from "@/components/dashboard/admin/confirm-action";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { AdminUserRow } from "@/types/booking";

const roles = ["customer", "owner", "admin"] as const;

/** Pick a role, then confirm. Disabled for the signed-in admin (the API blocks self-demotion too). */
export function RoleChanger({ user, isSelf }: { user: AdminUserRow; isSelf: boolean }) {
  const [role, setRole] = useState<(typeof roles)[number]>(user.role);
  const changed = role !== user.role;

  return (
    <div className="flex items-center justify-end gap-2">
      <Select value={role} onValueChange={(v) => setRole(v as typeof role)} disabled={isSelf}>
        <SelectTrigger size="sm" className="w-32 capitalize" aria-label={`Role for ${user.name}`}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {roles.map((r) => (
            <SelectItem key={r} value={r} className="capitalize">{r}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <ConfirmAction
        label="Save"
        ariaLabel={`Save role for ${user.name}`}
        variant={changed ? "default" : "outline"}
        disabled={!changed || isSelf}
        title="Change user role?"
        description={
          <p>
            <strong>{user.name}</strong> ({user.email}) will change from <strong className="capitalize">{user.role}</strong> to{" "}
            <strong className="capitalize">{role}</strong>. Their access changes on their next request.
          </p>
        }
        confirmLabel="Change role"
        destructive={role === "admin" || user.role === "admin"}
        request={() => ({ path: `/api/users/${user.id}/role`, method: "PATCH", body: { role } })}
        successMessage={`${user.name} is now ${/^[aeiou]/.test(role) ? "an" : "a"} ${role}`}
      />
    </div>
  );
}

import { Suspense } from "react";
import { redirect } from "next/navigation";

import { dashboardHome } from "@/config/dashboard";
import { requireAuth } from "@/lib/session";

/** /dashboard -> the signed-in user's default section. */
export default function DashboardIndex() {
  return (
    <Suspense>
      <RedirectToHome />
    </Suspense>
  );
}

async function RedirectToHome() {
  const { role } = await requireAuth("/dashboard");
  redirect(dashboardHome[role]);
  return null;
}

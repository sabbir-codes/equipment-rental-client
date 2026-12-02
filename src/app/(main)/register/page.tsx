import { Suspense } from "react";
import type { Metadata } from "next";

import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";
import { Skeleton } from "@/components/ui/skeleton";
import { isGoogleAuthEnabled } from "@/lib/auth";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <AuthShell
      eyebrow="Join EquipRent"
      title="Create your account"
      description="Book equipment from verified owners in minutes."
    >
      <Suspense fallback={<Skeleton className="h-[30rem] w-full" />}>
        <RegisterForm googleEnabled={isGoogleAuthEnabled} />
      </Suspense>
    </AuthShell>
  );
}

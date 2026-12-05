import { Suspense } from "react";
import type { Metadata } from "next";
import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";

import { ProfileForm } from "@/components/dashboard/profile-form";
import { PageHeader } from "@/components/dashboard/states";
import { UserAvatar } from "@/components/layout/user-nav";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatTimestamp } from "@/lib/format";
import { requireAuth } from "@/lib/session";

export const metadata: Metadata = { title: "My Profile" };

export default function ProfilePage() {
  return (
    <>
      <PageHeader title="My Profile" description="Your account details. Keep your phone and address current for deliveries." />
      <Suspense
        fallback={
          <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
            <Skeleton className="h-72 rounded-xl" />
            <Skeleton className="h-96 rounded-xl" />
          </div>
        }
      >
        <Profile />
      </Suspense>
    </>
  );
}

async function Profile() {
  const { session, role } = await requireAuth("/dashboard/profile");
  const user = session.user;
  const phone = (user.phone as string | null | undefined) ?? "";
  const address = (user.address as string | null | undefined) ?? "";

  const details: [typeof Mail, string][] = [
    [Mail, user.email],
    [Phone, phone || "No phone number"],
    [MapPin, address || "No address"],
    [CalendarDays, `Joined ${formatTimestamp(String(user.createdAt))}`],
  ];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[20rem_1fr]">
      <section className="flex flex-col items-center gap-4 rounded-xl border bg-card p-6 text-center shadow-card">
        <UserAvatar name={user.name} image={user.image} className="size-24 text-3xl" />
        <div className="space-y-1.5">
          <h2 className="heading-card text-xl">{user.name}</h2>
          <Badge variant="secondary" className="capitalize">
            {role}
          </Badge>
        </div>
        <ul className="w-full space-y-2.5 border-t border-dashed pt-4 text-left text-sm">
          {details.map(([Icon, text]) => (
            <li key={text} className="flex items-start gap-2.5 text-muted-foreground">
              <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span className="break-words">{text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border bg-card p-6 shadow-card">
        <h2 className="heading-card mb-5">Edit profile</h2>
        <ProfileForm email={user.email} initial={{ name: user.name, image: user.image ?? "", phone, address }} />
      </section>
    </div>
  );
}

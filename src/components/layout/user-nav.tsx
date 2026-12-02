"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, LogOut } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { signOut, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

export function UserAvatar({ name, image, className }: { name: string; image?: string | null; className?: string }) {
  return image ? (
    // eslint-disable-next-line @next/next/no-img-element -- user-provided URL from any host
    <img src={image} alt={name} className={cn("size-9 rounded-full border object-cover", className)} />
  ) : (
    <span
      className={cn(
        "flex size-9 items-center justify-center rounded-full bg-secondary font-display font-semibold text-primary",
        className,
      )}
      aria-label={name}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

/** Auth-aware actions for the navbar. `layout="stack"` is used in the mobile sheet. */
export function UserNav({ layout = "inline", onNavigate }: { layout?: "inline" | "stack"; onNavigate?: () => void }) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const stack = layout === "stack";

  async function handleLogout() {
    onNavigate?.();
    await signOut();
    toast.success("You've been logged out");
    router.push("/");
    router.refresh();
  }

  if (isPending) {
    return <Skeleton className={stack ? "h-24 w-full" : "h-10 w-48"} />;
  }

  if (!session) {
    return (
      <div className={cn("flex gap-2", stack && "flex-col")}>
        <Button variant={stack ? "outline" : "ghost"} asChild>
          <Link href="/login" onClick={onNavigate}>
            Login
          </Link>
        </Button>
        <Button asChild>
          <Link href="/register" onClick={onNavigate}>
            Register
          </Link>
        </Button>
      </div>
    );
  }

  const { user } = session;
  return (
    <div className={cn("flex items-center gap-2", stack && "flex-col items-stretch")}>
      {stack && (
        <div className="mb-2 flex items-center gap-3">
          <UserAvatar name={user.name} image={user.image} />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground capitalize">{user.role}</p>
          </div>
        </div>
      )}
      <Button variant="outline" asChild>
        <Link href="/dashboard" onClick={onNavigate}>
          <LayoutDashboard />
          Dashboard
        </Link>
      </Button>
      <Button variant="ghost" onClick={handleLogout}>
        <LogOut />
        Logout
      </Button>
      {!stack && <UserAvatar name={user.name} image={user.image} className="ml-1" />}
    </div>
  );
}

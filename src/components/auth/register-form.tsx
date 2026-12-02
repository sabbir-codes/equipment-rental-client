"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2, X } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { GoogleButton } from "@/components/auth/google-button";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signUp } from "@/lib/auth-client";
import { safeRedirect } from "@/lib/redirect";
import { cn } from "@/lib/utils";
import { registerSchema, type RegisterValues } from "@/lib/validation/auth";

const passwordRules = [
  { label: "At least 6 characters", test: (v: string) => v.length >= 6 },
  { label: "One uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
  { label: "One lowercase letter", test: (v: string) => /[a-z]/.test(v) },
];

export function RegisterForm({ googleEnabled }: { googleEnabled: boolean }) {
  const router = useRouter();
  const redirectTo = safeRedirect(useSearchParams().get("redirect"));

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", photoUrl: "", password: "" },
  });
  const password = useWatch({ control, name: "password" });

  async function onSubmit(values: RegisterValues) {
    const { error } = await signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
      image: values.photoUrl || undefined,
    });
    if (error) {
      toast.error(error.message ?? "Could not create your account");
      return;
    }
    toast.success("Account created — welcome to EquipRent!");
    router.replace(redirectTo);
    router.refresh();
  }

  function onInvalid() {
    toast.error("Please fix the highlighted fields");
  }

  const loginHref = redirectTo === "/" ? "/login" : `/login?redirect=${encodeURIComponent(redirectTo)}`;

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="name">Full name</FieldLabel>
          <Input id="name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
          <FieldError errors={[errors.name]} />
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
          <FieldError errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.photoUrl}>
          <FieldLabel htmlFor="photoUrl">Photo URL</FieldLabel>
          <Input
            id="photoUrl"
            type="url"
            placeholder="https://i.ibb.co/..."
            aria-invalid={!!errors.photoUrl}
            {...register("photoUrl")}
          />
          <FieldDescription>Optional. A direct link to your profile picture.</FieldDescription>
          <FieldError errors={[errors.photoUrl]} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
          <ul className="grid gap-1 text-xs" aria-label="Password requirements">
            {passwordRules.map((rule) => {
              const ok = rule.test(password ?? "");
              return (
                <li key={rule.label} className={cn("flex items-center gap-1.5", ok ? "text-success" : "text-muted-foreground")}>
                  {ok ? <Check className="size-3.5" /> : <X className="size-3.5" />}
                  {rule.label}
                </li>
              );
            })}
          </ul>
          <FieldError errors={[errors.password]} />
        </Field>

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" />}
          Create account
        </Button>

        {googleEnabled && (
          <>
            <FieldSeparator>or</FieldSeparator>
            <GoogleButton redirectTo={redirectTo} />
          </>
        )}

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href={loginHref} className="font-medium text-primary underline-offset-4 hover:underline">
            Log in
          </Link>
        </p>
      </FieldGroup>
    </form>
  );
}

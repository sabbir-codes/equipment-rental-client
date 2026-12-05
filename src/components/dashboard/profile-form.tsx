"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { authClient } from "@/lib/auth-client";
import { profileSchema, type ProfileValues } from "@/lib/validation/profile";

export function ProfileForm({ initial, email }: { initial: ProfileValues; email: string }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileValues>({ resolver: zodResolver(profileSchema), defaultValues: initial });

  async function onSubmit(values: ProfileValues) {
    // Validated again on the server (Better Auth hook); email and role can't be changed here.
    const { error } = await authClient.updateUser({
      name: values.name,
      image: values.image || null,
      phone: values.phone || null,
      address: values.address || null,
    } as Parameters<typeof authClient.updateUser>[0]);
    if (error) {
      toast.error(error.message ?? "Couldn't update your profile");
      return;
    }
    toast.success("Profile updated");
    reset(values);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit, () => toast.error("Please fix the highlighted fields"))} noValidate className="space-y-6">
      <FieldGroup className="gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="name">Full name</FieldLabel>
            <Input id="name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
            <FieldError errors={[errors.name]} />
          </Field>
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input id="email" value={email} disabled readOnly />
            <FieldDescription>Email can&apos;t be changed.</FieldDescription>
          </Field>
        </div>
        <Field data-invalid={!!errors.image}>
          <FieldLabel htmlFor="image">Profile image URL</FieldLabel>
          <Input id="image" type="url" placeholder="https://i.ibb.co/..." aria-invalid={!!errors.image} {...register("image")} />
          <FieldError errors={[errors.image]} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!errors.phone}>
            <FieldLabel htmlFor="phone">Phone number</FieldLabel>
            <Input id="phone" type="tel" autoComplete="tel" placeholder="+8801XXXXXXXXX" aria-invalid={!!errors.phone} {...register("phone")} />
            <FieldError errors={[errors.phone]} />
          </Field>
          <Field data-invalid={!!errors.address} className="sm:row-span-2">
            <FieldLabel htmlFor="address">Address</FieldLabel>
            <Textarea id="address" rows={3} autoComplete="street-address" aria-invalid={!!errors.address} {...register("address")} />
            <FieldError errors={[errors.address]} />
          </Field>
        </div>
      </FieldGroup>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" disabled={!isDirty || isSubmitting} onClick={() => reset(initial)}>
          Discard
        </Button>
        <Button type="submit" disabled={!isDirty || isSubmitting}>
          {isSubmitting ? <Loader2 className="animate-spin" /> : <Save />}
          Save changes
        </Button>
      </div>
    </form>
  );
}

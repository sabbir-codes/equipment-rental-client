"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { ImageUpload } from "@/components/dashboard/owner/image-upload";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { categories } from "@/config/categories";
import { authedFetch } from "@/lib/api-client";
import { rentalTypeOptions } from "@/lib/equipment-query";
import { conditionOptions, equipmentSchemaFor, type EquipmentFormValues } from "@/lib/validation/equipment";
import type { EquipmentStatus } from "@/types/equipment";

const blank: Partial<EquipmentFormValues> = {
  name: "", description: "", location: "", condition: "", brand: "", model: "", image: "", terms: "",
};

interface EquipmentFormProps {
  owner: { name: string; email: string };
  /** Present when editing an existing listing. */
  existing?: { id: string; values: EquipmentFormValues; status: EquipmentStatus; rejectionReason?: string | null };
  /** Where to go after saving or cancelling (admins return to All Equipment). */
  returnTo?: string;
}

export function EquipmentForm({ owner, existing, returnTo = "/dashboard/my-equipment" }: EquipmentFormProps) {
  const router = useRouter();
  const editing = Boolean(existing);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<EquipmentFormValues>({
    resolver: zodResolver(equipmentSchemaFor(existing?.values.image)),
    defaultValues: existing?.values ?? (blank as EquipmentFormValues),
  });

  async function onSubmit(values: EquipmentFormValues) {
    try {
      if (existing) {
        // Send only what changed; the server never accepts status/owner fields.
        const changes = Object.fromEntries(
          Object.keys(dirtyFields).map((k) => [k, values[k as keyof EquipmentFormValues]]),
        );
        if (Object.keys(changes).length === 0) {
          toast.info("Nothing to save");
          return;
        }
        await authedFetch(`/api/equipment/${existing.id}`, { method: "PATCH", body: JSON.stringify(changes) });
        toast.success("Equipment updated");
      } else {
        await authedFetch("/api/equipment", { method: "POST", body: JSON.stringify(values) });
        toast.success("Equipment submitted — an admin will review it shortly");
      }
      router.push(returnTo);
      router.refresh();
    } catch (error) {
      toast.error((error as Error).message || "Couldn't save equipment");
    }
  }

  const err = (name: keyof EquipmentFormValues) => ({ "data-invalid": !!errors[name] || undefined });

  return (
    <form onSubmit={handleSubmit(onSubmit, () => toast.error("Please fix the highlighted fields"))} noValidate className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-8">
          <FieldSet>
            <FieldLegend>Basic information</FieldLegend>
            <FieldGroup className="gap-5">
              <Field {...err("name")}>
                <FieldLabel htmlFor="name">Equipment name</FieldLabel>
                <Input id="name" placeholder="e.g. Mini Hydraulic Excavator" aria-invalid={!!errors.name} {...register("name")} />
                <FieldError errors={[errors.name]} />
              </Field>
              <Field {...err("description")}>
                <FieldLabel htmlFor="description">Description</FieldLabel>
                <Textarea id="description" rows={4} aria-invalid={!!errors.description} {...register("description")} />
                <FieldError errors={[errors.description]} />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field {...err("category")}>
                  <FieldLabel htmlFor="category">Category</FieldLabel>
                  <Controller
                    control={control}
                    name="category"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger id="category" className="w-full" aria-invalid={!!errors.category}>
                          <SelectValue placeholder="Choose a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((c) => (
                            <SelectItem key={c.slug} value={c.slug}>{c.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError errors={[errors.category]} />
                </Field>
                <Field {...err("location")}>
                  <FieldLabel htmlFor="location">Location</FieldLabel>
                  <Input id="location" placeholder="e.g. Dhaka, Gulshan" aria-invalid={!!errors.location} {...register("location")} />
                  <FieldError errors={[errors.location]} />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend>Pricing &amp; stock</FieldLegend>
            <FieldGroup className="grid gap-5 sm:grid-cols-3">
              <Field {...err("rentalPrice")}>
                <FieldLabel htmlFor="rentalPrice">Rental price ($)</FieldLabel>
                <Input id="rentalPrice" type="number" inputMode="decimal" min={0} step="0.01" aria-invalid={!!errors.rentalPrice} {...register("rentalPrice", { valueAsNumber: true })} />
                <FieldError errors={[errors.rentalPrice]} />
              </Field>
              <Field {...err("rentalType")}>
                <FieldLabel htmlFor="rentalType">Rental type</FieldLabel>
                <Controller
                  control={control}
                  name="rentalType"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="rentalType" className="w-full" aria-invalid={!!errors.rentalType}>
                        <SelectValue placeholder="Per…" />
                      </SelectTrigger>
                      <SelectContent>
                        {rentalTypeOptions.map((o) => (
                          <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError errors={[errors.rentalType]} />
              </Field>
              <Field {...err("availableQuantity")}>
                <FieldLabel htmlFor="availableQuantity">Available quantity</FieldLabel>
                <Input id="availableQuantity" type="number" inputMode="numeric" min={0} step={1} aria-invalid={!!errors.availableQuantity} {...register("availableQuantity", { valueAsNumber: true })} />
                <FieldError errors={[errors.availableQuantity]} />
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend>Specifications</FieldLegend>
            <FieldGroup className="grid gap-5 sm:grid-cols-3">
              <Field {...err("condition")}>
                <FieldLabel htmlFor="condition">Condition</FieldLabel>
                <Controller
                  control={control}
                  name="condition"
                  render={({ field }) => (
                    <Select value={field.value || undefined} onValueChange={field.onChange}>
                      <SelectTrigger id="condition" className="w-full" aria-invalid={!!errors.condition}>
                        <SelectValue placeholder="Choose…" />
                      </SelectTrigger>
                      <SelectContent>
                        {[...new Set([...conditionOptions, ...(field.value ? [field.value] : [])])].map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError errors={[errors.condition]} />
              </Field>
              <Field {...err("brand")}>
                <FieldLabel htmlFor="brand">Brand</FieldLabel>
                <Input id="brand" aria-invalid={!!errors.brand} {...register("brand")} />
                <FieldError errors={[errors.brand]} />
              </Field>
              <Field {...err("model")}>
                <FieldLabel htmlFor="model">Model</FieldLabel>
                <Input id="model" aria-invalid={!!errors.model} {...register("model")} />
                <FieldError errors={[errors.model]} />
              </Field>
            </FieldGroup>
          </FieldSet>

          <Field {...err("terms")}>
            <FieldLabel htmlFor="terms">Rental terms &amp; conditions</FieldLabel>
            <Textarea id="terms" rows={4} placeholder="Deposit, delivery, fuel, damage policy…" aria-invalid={!!errors.terms} {...register("terms")} />
            <FieldError errors={[errors.terms]} />
          </Field>
        </div>

        {/* Side column: image, status, owner */}
        <div className="space-y-6">
          <Field {...err("image")}>
            <FieldLabel>Equipment image</FieldLabel>
            <Controller
              control={control}
              name="image"
              render={({ field }) => <ImageUpload value={field.value} onChange={(url) => field.onChange(url)} invalid={!!errors.image} />}
            />
            <FieldDescription>Hosted on imgbb.</FieldDescription>
            <FieldError errors={[errors.image]} />
          </Field>

          <div className="space-y-3 rounded-xl border bg-muted/40 p-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="spec-label">Status</span>
              <StatusBadge status={existing?.status ?? "pending"} />
            </div>
            {existing?.status === "rejected" && existing.rejectionReason && (
              <p className="text-xs text-destructive">Reason: {existing.rejectionReason}</p>
            )}
            <p className="text-xs text-muted-foreground">
              {editing ? "Status is set by an admin and can't be changed here." : "New listings start as pending until an admin approves them."}
            </p>
            <div className="border-t border-dashed pt-3">
              <span className="spec-label">Owner</span>
              <p className="font-medium">{owner.name}</p>
              <p className="text-xs text-muted-foreground">{owner.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 border-t pt-6 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={() => router.push(returnTo)} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="animate-spin" /> : <Send />}
          {editing ? "Save changes" : "Submit for review"}
        </Button>
      </div>
    </form>
  );
}

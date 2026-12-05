"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Uploads to imgbb via our /api/upload/image route and reports the hosted URL. */
export function ImageUpload({
  value,
  onChange,
  invalid,
}: {
  value: string;
  onChange: (url: string) => void;
  invalid?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function upload(file: File) {
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be 5 MB or smaller");
      return;
    }
    setUploading(true);
    try {
      const form = new FormData();
      form.append("image", file);
      const res = await fetch("/api/upload/image", { method: "POST", body: form });
      const body = (await res.json()) as { success: boolean; message?: string; data?: { url: string } };
      if (!res.ok || !body.data) throw new Error(body.message ?? "Upload failed");
      onChange(body.data.url);
      toast.success("Image uploaded");
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] w-full max-w-sm flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border-2 border-dashed bg-muted/40 text-center",
        invalid && "border-destructive",
      )}
    >
      {value ? (
        // eslint-disable-next-line @next/next/no-img-element -- preview of the just-uploaded file
        <img src={value} alt="Equipment preview" className="absolute inset-0 size-full object-cover" />
      ) : (
        <>
          <ImagePlus className="size-8 text-muted-foreground" aria-hidden />
          <p className="px-4 text-sm text-muted-foreground">JPG, PNG, WebP or GIF · up to 5 MB</p>
        </>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="sr-only"
        aria-label="Upload equipment image"
        onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
      />
      <Button
        type="button"
        variant={value ? "secondary" : "outline"}
        size="sm"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className={cn(value && "absolute right-3 bottom-3 shadow-card")}
      >
        {uploading ? <Loader2 className="animate-spin" /> : value ? <RefreshCw /> : <ImagePlus />}
        {uploading ? "Uploading…" : value ? "Replace image" : "Upload image"}
      </Button>
    </div>
  );
}

import { NextResponse, type NextRequest } from "next/server";

import { auth } from "@/lib/auth";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

const fail = (status: number, message: string) => NextResponse.json({ success: false, message }, { status });

/**
 * Uploads an image to imgbb on the server, so IMGBB_API_KEY never reaches the browser.
 * Signed-in users only. Body: multipart/form-data with an `image` file.
 */
export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return fail(401, "Authentication required");

  const key = process.env.IMGBB_API_KEY;
  if (!key) return fail(503, "Image uploads are not configured");

  const form = await request.formData().catch(() => null);
  const file = form?.get("image");
  if (!(file instanceof File)) return fail(400, "Attach an image file in the `image` field");
  if (!ALLOWED_TYPES.includes(file.type)) return fail(400, "Only JPG, PNG, WebP or GIF images are allowed");
  if (file.size > MAX_BYTES) return fail(400, "Image must be 5 MB or smaller");

  const upstream = new FormData();
  upstream.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(key)}`, { method: "POST", body: upstream }).catch(() => null);
  const body = (await res?.json().catch(() => null)) as { success?: boolean; data?: { url?: string } } | null;

  if (!res?.ok || !body?.success || !body.data?.url) return fail(502, "Image upload failed. Please try again.");
  return NextResponse.json({ success: true, data: { url: body.data.url } });
}

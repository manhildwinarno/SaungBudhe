import { contactSchema } from "@/lib/schemas/contactSchema";
import { supabase } from "@/lib/supabase";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (entry.count >= MAX_REQUESTS) return true;

  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return Response.json(
      { error: "Terlalu banyak permintaan. Coba lagi beberapa menit lagi." },
      { status: 429 },
    );
  }

  try {
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        { error: result.error.issues[0]?.message || "Validasi gagal" },
        { status: 400 },
      );
    }
    const { error } = await supabase
      .from("contact_messages")
      .insert(result.data);

    if (error) {
      console.error("Supabase error:", error);
      return Response.json({ error: "Gagal menyimpan pesan" }, { status: 500 });
    }

    return Response.json(
      { success: true, message: "Pesan berhasil dikirim" },
      { status: 201 },
    );
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }
}

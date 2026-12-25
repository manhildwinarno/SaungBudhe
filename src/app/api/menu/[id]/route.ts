import { queryMenuById } from "@/lib/queries";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { searchParams } = new URL(request.url);
  const { id } = await params;
  const locale = searchParams.get("locale") === "en" ? "en" : "id";
  const item = await queryMenuById(id, locale);
  if (!item) return new Response(null, { status: 404 });
  return Response.json(item);
}

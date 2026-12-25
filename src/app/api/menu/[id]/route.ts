import { client } from "@/sanity/lib/client";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get("locale") === "en" ? "en" : "id";
  const { id } = await params;
  const item = await client.fetch(
    `
    *[_type == "menu" && _id == $id][0] {
        "id": _id,
        "name": nama_makanan,
        "slug": slug.current,
        "price": harga,
        "image": foto.asset->url,
        "description": select(
          $locale == "en" && defined(deskripsi_en) && deskripsi_en != "" => deskripsi_en, deskripsi
        ),
        "category": kategori,
    }
  `,
    { id, locale },
  );
  if (!item) return new Response(null, { status: 404 });
  return Response.json(item);
}

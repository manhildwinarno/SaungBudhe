import { client } from "@/sanity/lib/client";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get("locale") === "en" ? "en" : "id";
  const menuItems = await client.fetch(
    `
        *[_type == "menu"] {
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
    { locale },
  );
  return Response.json(menuItems);
}

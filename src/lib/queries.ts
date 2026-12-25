import { client } from "@/sanity/lib/client";
import { testimonials } from "@/lib/testimonials";

const DESCRIPTION_FIELD = `select(
  $locale == "en" && defined(deskripsi_en) && deskripsi_en != "" => deskripsi_en,
  deskripsi
)`;

export async function queryAllMenus(locale: string = "id") {
  return client.fetch(
    `*[_type == "menu"] {
      "id": _id,
      "name": nama_makanan,
      "slug": slug.current,
      "price": harga,
      "image": foto.asset->url,
      "description": ${DESCRIPTION_FIELD},
      "category": kategori,
    }`,
    { locale },
  );
}

export async function queryMenuById(id: string, locale: string = "id") {
  return client.fetch(
    `*[_type == "menu" && _id == $id][0] {
      "id": _id,
      "name": nama_makanan,
      "slug": slug.current,
      "price": harga,
      "image": foto.asset->url,
      "description": ${DESCRIPTION_FIELD},
      "category": kategori,
    }`,
    { id, locale },
  );
}

export function queryTestimonials(locale: string = "id") {
  return testimonials.map(({ review_en, ...item }) => ({
    ...item,
    review: locale === "en" ? (review_en ?? item.review) : item.review,
  }));
}

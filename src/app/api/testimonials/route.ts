import { testimonials } from "@/lib/testimonials";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get("locale") === "en" ? "en" : "id";
  return Response.json(
    testimonials.map(({ review_en, ...item }) => ({
      ...item,
      review: locale === "en" ? (review_en ?? item.review) : item.review,
    })),
  );
}

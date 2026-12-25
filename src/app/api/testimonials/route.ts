import { queryTestimonials } from "@/lib/queries";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get("locale") === "en" ? "en" : "id";
  const item = queryTestimonials(locale);
  return Response.json(item);
}

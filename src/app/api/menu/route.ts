import { queryAllMenus } from "@/lib/queries";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get("locale") === "en" ? "en" : "id";
  const menuItems = await queryAllMenus(locale);
  return Response.json(menuItems);
}

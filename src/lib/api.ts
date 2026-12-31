import { contactFormType } from "./schemas/contactSchema";
import { orderFormType } from "./schemas/orderSchema";

function getBaseUrl() {
  if (typeof window !== "undefined") return "";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export async function getAllMenus(locale: string = "id") {
  const res = await fetch(
    `${getBaseUrl()}/api/menu?locale=${encodeURIComponent(locale)}`,
  );
  if (!res.ok) throw new Error("Failed to fetch menus");
  return res.json();
}

export async function getMenuById(id: string, locale: string = "id") {
  const res = await fetch(
    `${getBaseUrl()}/api/menu/${id}?locale=${encodeURIComponent(locale)}`,
  );
  if (!res.ok) throw new Error("Failed to fetch specific menus");
  return res.json();
}

export async function getTestimonials(locale: string = "id") {
  const res = await fetch(
    `${getBaseUrl()}/api/testimonials?locale=${encodeURIComponent(locale)}`,
  );
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export async function sendContactForm(data: contactFormType) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) throw new Error(result.error || "Failed to send");
  return result;
}

export async function sendOrderForm(data: orderFormType) {
  const res = await fetch("api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) throw new Error(result.error || "Failed to send");
  return result;
}

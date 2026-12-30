import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Saung Budhe",
    short_name: "Saung Budhe",
    description:
      "Sensasi Mie Hotplate yang Panasnya Pantang Padam! Pesan menu favoritmu langsung dari HP.",
    start_url: "/id",
    display: "standalone",
    background_color: "#fff7ed",
    theme_color: "#450a0a",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}

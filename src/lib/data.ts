import { MapPin, Clock, Phone } from "lucide-react";

export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Mie+Hotplate+Gachor+Make+Depok";

export const EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.3!2d106.82!3d-6.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjInNDguMCJTIDEwNsKwNDknMTIuMCJF!5e0!3m2!1sen!2sid!4v1234567890";

export const headerData = [
  { key: "home", href: "/#home" },
  { key: "menu", href: "/menu" },
  { key: "about", href: "/#about" },
  { key: "contact", href: "/#contact" },
] as const;

export const menuType = [
  { key: "all", title: "All", value: "all" },
  { key: "mie_gachoor", title: "Mie Gachoor", value: "mie-gachorr" },
  { key: "ayam", title: "Ayam", value: "ayam" },
  { key: "sop", title: "Sop", value: "sop" },
  { key: "jepang", title: "Jepang", value: "jepang" },
  { key: "snack", title: "Snack", value: "snack" },
  { key: "minuman", title: "Minuman", value: "minuman" },
] as const;

export const details = [
  {
    key: "pangsit",
    position: "absolute top-[9%] left-[6%] max-w-[18%]",
  },
  {
    key: "ayam",
    position: "absolute top-[8%] right-[0%] max-w-[20%]",
  },
  {
    key: "hotplate",
    position: "absolute bottom-[12%] left-[0%] max-w-[18%]",
  },
  {
    key: "sayuran",
    position: "absolute top-[72%] right-0 max-w-[20%]",
  },
] as const;

export const contactInfo = [
  {
    icon: MapPin,
    lines: [
      "Gg balong, Jl. Kp. Pitara lama, RT.001/RW.06,",
      "Rangkapan Jaya, Kec. Pancoran Mas, Kota",
      "Depok, Jawa Barat 16435",
    ],
  },
  {
    icon: Clock,
    lineKeys: ["days", "time", "closed"],
  },
  {
    icon: Phone,
    lines: ["+6281319814263"],
  },
] as const;

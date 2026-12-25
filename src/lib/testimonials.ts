export interface TestimonialsType {
  id: number;
  name: string;
  review: string;
  review_en?: string;
  rating: number;
  menuName?: string;
}

export const testimonials: TestimonialsType[] = [
  {
    id: 1,
    name: "Hilman RD",
    review: "Pedesnya pas, gurihnya mantep. Bikin nagih terus!",
    review_en:
      "Just the right amount of heat, packed with savory flavor. So good, I keep coming back!",
    rating: 5,
    menuName: "Nasi Goreng Gachoor",
  },
  {
    id: 2,
    name: "Rina",
    review:
      "Rasa sambelnya nampol di lidah, berasa banget bumbu rempahnya. Pokoknya nagih!",
    review_en:
      "The chili sauce brings a bold kick, and the spices really shine. Absolutely addictive!",
    rating: 4,
    menuName: "Ayam Penyet Gachoor",
  },
  {
    id: 3,
    name: "Mamat",
    review:
      "Ayamnya empuk, bumbu meresap sampai ke dalam. Gak bohong, ini favorit baru saya!",
    review_en:
      "The chicken is tender, and the seasoning is infused all the way through. No joke, this is my new favorite!",
    rating: 4.5,
    menuName: "Ayam Goreng Mentega",
  },
  {
    id: 4,
    name: "Ucup",
    review: "Manis gurihnya pas, bumbunya medok. Bikin nambah nasi terus!",
    review_en:
      "Perfectly sweet and savory, with rich seasoning. I keep reaching for more rice!",
    rating: 5,
    menuName: "Ayam Bakar Kecap",
  },
];

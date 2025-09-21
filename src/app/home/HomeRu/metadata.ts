import type { Metadata } from "next";

// This object provides the specific Russian metadata for this page.
// It will automatically override the root layout's English metadata.
export const metadata: Metadata = {
  title: "CAGS | Бумага для самокруток, сигаретные гильзы и табак для кальяна",
  description:
    "Откройте для себя CAGS, мирового лидера в производстве табачных изделий с более чем 40-летним опытом. Премиальная бумага для самокруток, сигаретные гильзы, табак для кальяна и шиши, поставляемые по всему миру.",
  keywords:
    "бумага для самокруток, сигаретные гильзы, табак для кальяна, табачная компания, бренд табака для кальяна, мировой дистрибьютор табака, премиальная бумага для самокруток",
  openGraph: {
    title: "CAGS | Бумага для самокруток, сигаретные гильзы и табак для кальяна",
    description:
      "CAGS — мировой лидер в производстве бумаги для самокруток, сигаретных гильз и табака для кальяна. Продукция поставляется в 33 страны, наследие компании насчитывает более 40 лет.",
    url: "https://cagsgrp.com/home/HomeRu", // The canonical URL for the Russian page
    images: [
      {
        url: "/og-image.jpg", // Ensure this image exists in your public folder
        width: 1200,
        height: 630,
        alt: "Продукция CAGS для кальяна",
      },
    ],
    type: "website",
    locale: "ru_RU", // Specifies the Russian locale for social sharing
  },
};

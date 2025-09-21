import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CAGS | Бумага для самокруток, сигаретные гильзы и табак для кальяна",
  description:
    "Откройте для себя CAGS — международную табачную компанию с более чем 40-летним опытом. Премиальная бумага для самокруток, сигаретные гильзы, кальяны и табак для кальяна, распространяемые по всему миру.",
  keywords:
    "бумага для самокруток, сигаретные гильзы, табак для кальяна, табачная компания, бренд табака для кальяна, международный дистрибьютор табака, премиальная бумага для самокруток",
  openGraph: {
    title: "CAGS | Бумага для самокруток, сигаретные гильзы и табак для кальяна",
    description:
      "CAGS — мировой лидер в производстве бумаги для самокруток, сигаретных гильз и табака для кальяна. Продукция распространяется в 33 странах и имеет более чем 40-летнюю историю.",
    url: "https://cagsgrp.com/home/HomeRu", // Note: It's good practice to update the URL to the specific Russian page URL
    images: [
      {
        url: "/og-image.jpg", // This URL should remain the same if it's a global image
        width: 1200,
        height: 630,
        alt: "Табачная продукция CAGS для кальяна",
      },
    ],
    type: "website",
  },
};
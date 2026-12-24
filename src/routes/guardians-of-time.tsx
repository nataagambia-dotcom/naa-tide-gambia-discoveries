import { createFileRoute } from "@tanstack/react-router";
import { SignatureHeritagePage } from "@/components/heritage/SignatureHeritagePage";
import { signatureCollection, signaturePhoto } from "@/lib/signature-heritage";

const collection = signatureCollection("guardians");
const hero = signaturePhoto(collection.heroPhoto);

export const Route = createFileRoute("/guardians-of-time")({ staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Guardians of Time — Majestic Baobabs | NaTAA Gambia" },
      { name: "description", content: "Meet The Gambia's majestic baobabs: living giants, community landmarks and silent witnesses with timeless stories rooted beneath their branches." },
      { property: "og:title", content: "Guardians of Time — NaTAA Gambia" },
      { property: "og:description", content: "Discover the Majestic Baobabs of The Gambia. Living giants. Silent witnesses. Timeless stories." },
      { property: "og:type", content: "article" },
      { property: "og:image", content: hero.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: hero.url },
    ],
  }),
  component: GuardiansOfTimePage,
});

function GuardiansOfTimePage() {
  return <SignatureHeritagePage collection={collection} />;
}

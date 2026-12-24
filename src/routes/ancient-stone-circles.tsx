import { createFileRoute } from "@tanstack/react-router";
import { SignatureHeritagePage } from "@/components/heritage/SignatureHeritagePage";
import { signatureCollection, signaturePhoto } from "@/lib/signature-heritage";

const collection = signatureCollection("stone-circles");
const hero = signaturePhoto(collection.heroPhoto);

export const Route = createFileRoute("/ancient-stone-circles")({ staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "The Land of Ancient Stone Circles | NaTAA Gambia" },
      { name: "description", content: "Discover Wassu, Kerbatch and The Gambia's wider megalithic heritage — ancient mysteries, extraordinary craftsmanship and stories written in stone." },
      { property: "og:title", content: "The Land of Ancient Stone Circles — NaTAA Gambia" },
      { property: "og:description", content: "The Megalithic Wonders of The Gambia. Follow the stones and discover their stories." },
      { property: "og:type", content: "article" },
      { property: "og:image", content: hero.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: hero.url },
    ],
  }),
  component: AncientStoneCirclesPage,
});

function AncientStoneCirclesPage() {
  return <SignatureHeritagePage collection={collection} />;
}

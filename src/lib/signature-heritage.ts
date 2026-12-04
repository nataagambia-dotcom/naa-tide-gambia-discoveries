import data from "@/data/signature-heritage.json";

export type SignatureSlug = "stone-circles" | "guardians";
export type SignaturePath = "/ancient-stone-circles" | "/guardians-of-time";
export type SignaturePhoto = { url: string; alt: string; credit: string; source: string };
export type SignatureChapter = {
  id: string;
  nav: string;
  eyebrow: string;
  title: string;
  photo?: string;
  paragraphs: string[];
};
export type SignatureItem = {
  id: string;
  title: string;
  location: string;
  label: string;
  description: string;
  photo: string;
  siteKey?: string;
  beyondId?: string;
  directorySearch?: string;
  mapQuery?: string;
};
export type SignatureCollection = {
  slug: SignatureSlug;
  path: SignaturePath;
  theme: "stone" | "tree";
  menuLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  tagline: string;
  heroPhoto: string;
  opening: Omit<SignatureChapter, "photo">;
  preItems: SignatureChapter[];
  itemsId: string;
  itemsEyebrow: string;
  itemsTitle: string;
  itemsIntro: string[];
  itemsNote: string;
  items: SignatureItem[];
  postItems: SignatureChapter[];
  map: { id: string; nav: string; eyebrow: string; title: string; intro: string; note: string };
  trail: { id: string; nav: string; eyebrow: string; title: string; intro: string; steps: { title: string; text: string }[] };
  preservation: { id: string; nav: string; eyebrow: string; title: string; paragraphs: string[]; points: string[] };
  closing: string;
  sources: { name: string; url: string }[];
};

type SignatureData = {
  photos: Record<string, SignaturePhoto>;
  collections: Record<SignatureSlug, SignatureCollection>;
};

const signatureData = data as SignatureData;

export const signatureCollections = Object.values(signatureData.collections);
export const signaturePhotos = signatureData.photos;

export function signatureCollection(slug: SignatureSlug): SignatureCollection {
  return signatureData.collections[slug];
}

export function signaturePhoto(key: string): SignaturePhoto {
  const photo = signatureData.photos[key];
  if (!photo) throw new Error(`Unknown signature heritage photo: ${key}`);
  return photo;
}

export function signatureByPath(path: string) {
  return signatureCollections.find(collection => collection.path === path);
}

export function signaturePathByMenuItem(item: string): SignaturePath | undefined {
  return signatureCollections.find(collection => collection.menuLabel === item)?.path;
}

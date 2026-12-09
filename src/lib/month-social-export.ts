import { socialCaption, socialFilename, type ShareEvent, type SocialFormat } from "./event-share-card";

export function monthExportEntries(cards: ShareEvent[], format: SocialFormat) {
  return cards.map((card, index) => ({
    card,
    filename: `${String(index + 1).padStart(3, "0")}-${socialFilename(card.title, format)}`,
  }));
}

export function monthExportCaptions(cards: ShareEvent[], month: string) {
  return `${month} · NaTAA Gambia\n\nUnzip this folder and upload numbered PNG images in order. Choose as many slides as your social app allows; split larger collections into multiple posts. Story images can be uploaded separately. This download does not post automatically.\nSeasonal experiences and dates needing confirmation are labelled on their cards. Confirm organiser details before promoting events. Retain the source and photo credits below.\n\n${cards.map((card, i) => `${String(i + 1).padStart(3, "0")}\n${socialCaption(card)}`).join("\n\n")}`;
}
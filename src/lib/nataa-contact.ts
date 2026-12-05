export const NATAA_INSTAGRAM = "https://www.instagram.com/nataa.gambia/";
export const NATAA_INSTAGRAM_HANDLE = "@nataa.gambia";

export function openNataaAssistant() {
  window.dispatchEvent(new Event("nataa:open-assistant"));
}

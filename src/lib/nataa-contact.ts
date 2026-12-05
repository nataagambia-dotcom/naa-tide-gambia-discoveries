export const NATAA_INSTAGRAM = "https://www.instagram.com/nataagambia/";

export function openNataaAssistant() {
  window.dispatchEvent(new Event("nataa:open-assistant"));
}

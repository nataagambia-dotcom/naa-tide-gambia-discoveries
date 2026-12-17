/**
 * Site language switch. English is the written language of the site; every other choice is
 * machine-translated in the visitor's browser by Google's website translator, which is only
 * requested once a visitor picks another language (keyless, no backend, portable).
 */
export type SiteLanguage = { label: string; name: string; code: string };

export const siteLanguages: readonly SiteLanguage[] = [
  { label: "ENG", name: "English", code: "en" },
  { label: "NL", name: "Nederlands (Dutch)", code: "nl" },
  { label: "DE", name: "Deutsch (German)", code: "de" },
  { label: "SV", name: "Svenska (Swedish)", code: "sv" },
  { label: "NO", name: "Norsk (Norwegian)", code: "no" },
  { label: "DA", name: "Dansk (Danish)", code: "da" },
  { label: "ES", name: "Español (Spanish)", code: "es" },
  { label: "FR", name: "Français (French)", code: "fr" },
  { label: "IT", name: "Italiano (Italian)", code: "it" },
  { label: "PT", name: "Português (Portuguese)", code: "pt" },
  { label: "FI", name: "Suomi (Finnish)", code: "fi" },
  { label: "TR", name: "Türkçe (Turkish)", code: "tr" },
  { label: "RU", name: "Русский (Russian)", code: "ru" },
  { label: "AR", name: "العربية (Arabic)", code: "ar" },
  { label: "ZH", name: "中文 (Chinese)", code: "zh-CN" },
  { label: "JA", name: "日本語 (Japanese)", code: "ja" },
  { label: "ID", name: "Bahasa Indonesia (Indonesian)", code: "id" },
  { label: "CA", name: "Català (Catalan)", code: "ca" },
];

export const SOURCE_LANGUAGE = "en";
export const LANGUAGE_STORAGE_KEY = "nataa-language";
export type LanguageStatus = "idle" | "loading" | "error";

/** Only languages offered in the menu are accepted; anything else falls back to English. */
export function resolveLanguage(code: string | null | undefined): string {
  return siteLanguages.some((l) => l.code === code) ? (code as string) : SOURCE_LANGUAGE;
}

export function languageLabel(code: string): string {
  return siteLanguages.find((l) => l.code === code)?.label ?? "ENG";
}

/** Value of the translator's own preference cookie for a target language. */
export function translatorCookie(code: string): string {
  return `/${SOURCE_LANGUAGE}/${code}`;
}

export const translatorLanguages = siteLanguages
  .filter((l) => l.code !== SOURCE_LANGUAGE)
  .map((l) => l.code)
  .join(",");

/* ---------- browser-only state ---------- */
let current = SOURCE_LANGUAGE;
let status: LanguageStatus = "idle";
let started = false;
let patched = false;
let scriptReady: Promise<void> | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function subscribeLanguage(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
export const getLanguage = () => current;
export const getLanguageStatus = () => status;
export const getServerLanguage = () => SOURCE_LANGUAGE;
export const getServerLanguageStatus = (): LanguageStatus => "idle";

function setStatus(next: LanguageStatus) { status = next; emit(); }

function cookieDomains(): string[] {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = ["", host, `.${host}`];
  if (parts.length > 2) domains.push(`.${parts.slice(-2).join(".")}`);
  return domains;
}

function writeCookie(value: string | null) {
  for (const domain of cookieDomains()) {
    const scope = `path=/${domain ? `; domain=${domain}` : ""}`;
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; ${scope}`;
  }
  if (value) document.cookie = `googtrans=${value}; path=/`;
}

/**
 * The translator swaps text for its own elements, so React can later be asked to remove or
 * insert beside a node that has moved. Tolerate that instead of crashing the page.
 */
function tolerateTranslatedDom() {
  if (patched) return;
  patched = true;
  const remove = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) {
      if (child.parentNode) remove.call(child.parentNode, child);
      return child;
    }
    return remove.call(this, child) as T;
  };
  const insert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return insert.call(this, node, null) as T;
    return insert.call(this, node, ref) as T;
  };
}

type TranslatorWindow = Window & {
  googleTranslateElementInit?: () => void;
  google?: { translate?: { TranslateElement?: new (options: Record<string, unknown>, id: string) => unknown } };
};

function loadTranslator(): Promise<void> {
  if (scriptReady) return scriptReady;
  scriptReady = new Promise<void>((resolve, reject) => {
    const w = window as TranslatorWindow;
    const host = document.createElement("div");
    host.id = "nataa-translate-host";
    host.setAttribute("aria-hidden", "true");
    document.body.appendChild(host);
    const timer = window.setTimeout(() => reject(new Error("Translator timed out")), 15000);
    w.googleTranslateElementInit = () => {
      window.clearTimeout(timer);
      const Element = w.google?.translate?.TranslateElement;
      if (!Element) { reject(new Error("Translator unavailable")); return; }
      new Element({ pageLanguage: SOURCE_LANGUAGE, includedLanguages: translatorLanguages, autoDisplay: false }, host.id);
      resolve();
    };
    const script = document.createElement("script");
    script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    script.onerror = () => { window.clearTimeout(timer); reject(new Error("Translator blocked")); };
    document.head.appendChild(script);
  });
  scriptReady.catch(() => { scriptReady = null; document.getElementById("nataa-translate-host")?.remove(); });
  return scriptReady;
}

function chooseInTranslator(code: string): Promise<void> {
  return new Promise((resolve, reject) => {
    let tries = 0;
    const timer = window.setInterval(() => {
      const combo = document.querySelector<HTMLSelectElement>("select.goog-te-combo");
      const ready = combo && Array.from(combo.options).some((o) => o.value === code);
      if (combo && ready) {
        window.clearInterval(timer);
        if (combo.value !== code || !document.documentElement.className.includes("translated-")) {
          combo.value = code;
          combo.dispatchEvent(new Event("change", { bubbles: true }));
        }
        resolve();
      } else if (++tries > 60) {
        window.clearInterval(timer);
        reject(new Error("Translator did not start"));
      }
    }, 200);
  });
}

function translate(code: string) {
  tolerateTranslatedDom();
  writeCookie(translatorCookie(code));
  setStatus("loading");
  loadTranslator()
    .then(() => chooseInTranslator(code))
    .then(() => { if (current === code) setStatus("idle"); })
    .catch(() => {
      if (current !== code) return;
      writeCookie(null);
      try { window.localStorage.removeItem(LANGUAGE_STORAGE_KEY); } catch { /* storage unavailable */ }
      current = SOURCE_LANGUAGE;
      setStatus("error");
    });
}

/** Restores the visitor's saved language once per page load. */
export function startLanguage() {
  if (started || typeof window === "undefined") return;
  started = true;
  let saved: string | null = null;
  try { saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY); } catch { /* storage unavailable */ }
  const code = resolveLanguage(saved);
  if (code === SOURCE_LANGUAGE) return;
  current = code;
  emit();
  translate(code);
}

export function setLanguage(next: string) {
  const code = resolveLanguage(next);
  if (code === current && status !== "error") return;
  if (code === SOURCE_LANGUAGE) {
    const wasTranslated = current !== SOURCE_LANGUAGE;
    writeCookie(null);
    try { window.localStorage.removeItem(LANGUAGE_STORAGE_KEY); } catch { /* storage unavailable */ }
    current = SOURCE_LANGUAGE;
    setStatus("idle");
    // The original English wording comes back cleanly from a fresh page.
    if (wasTranslated) window.location.reload();
    return;
  }
  try { window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code); } catch { /* storage unavailable */ }
  current = code;
  translate(code);
}

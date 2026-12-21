import { useEffect, useRef } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";

type Listener = [EventTarget, string, EventListenerOrEventListenerObject, boolean | AddEventListenerOptions | undefined];

// Renders an owner-supplied page exactly as written, between the site header and footer. The supplied behaviour
// runs against this page's own markup only, and everything it attaches to the window is removed on leaving.
export function SuppliedStoryPage({ name, content, script }: { name: string; content: string; script: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.innerHTML = content; // fresh nodes, so the behaviour is never attached twice
    const title = document.title, listeners: Listener[] = [];
    const track = (target: EventTarget) => (type: string, fn: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions) => {
      listeners.push([target, type, fn, options]); EventTarget.prototype.addEventListener.call(target, type, fn, options);
    };
    const scoped: Record<string, unknown> = {
      querySelector: (s: string) => root.querySelector(s),
      querySelectorAll: (s: string) => root.querySelectorAll(s),
      getElementById: (id: string) => root.querySelector(`#${CSS.escape(id)}`),
      addEventListener: track(document),
    };
    const doc = new Proxy(document, {
      get(target, key) {
        if (typeof key === "string" && key in scoped) return scoped[key];
        const value: unknown = Reflect.get(target, key, target);
        return typeof value === "function" ? (value as (...a: unknown[]) => unknown).bind(target) : value;
      },
      set(target, key, value) { return Reflect.set(target, key, value, target); },
    });
    const original = window.addEventListener;
    window.addEventListener = track(window) as typeof window.addEventListener;
    try { new Function("document", script)(doc); }
    catch (error) { console.error("Supplied story page behaviour failed", error); }
    finally { window.addEventListener = original; }
    return () => { for (const [t, type, fn, o] of listeners) t.removeEventListener(type, fn, o); document.title = title; };
  }, [content, script]);
  return <><SiteHeader /><div ref={ref} className={`story-${name}`} dangerouslySetInnerHTML={{ __html: content }} /><HomeFooter /></>;
}

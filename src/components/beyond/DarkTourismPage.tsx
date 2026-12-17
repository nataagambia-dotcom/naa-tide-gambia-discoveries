import { useEffect, useRef } from "react";
import manuscript from "./dark-tourism.html?raw";

/** The owner's manuscript is deliberately kept verbatim, separate from registry records. */
export function DarkTourismPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const abort = new AbortController();
    const options = { signal: abort.signal };
    const directory = root.querySelector<HTMLDialogElement>("#directory");
    const lightbox = root.querySelector<HTMLDialogElement>("#lightbox");
    const input = root.querySelector<HTMLInputElement>("#site-search");
    const list = root.querySelector<HTMLElement>("#directory-list");
    if (!directory || !lightbox || !input || !list) return;
    directory.setAttribute("aria-labelledby", "directory-heading");
    directory.querySelector("h2")?.setAttribute("id", "directory-heading");
    lightbox.setAttribute("aria-labelledby", "lightbox-title");
    const groups = [...root.querySelectorAll<HTMLElement>("[data-journey]")];
    const details = [...root.querySelectorAll<HTMLDetailsElement>(".story details")];
    const photos = [...root.querySelectorAll<HTMLButtonElement>("[data-lightbox]")];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let photoIndex = 0;
    let frame = 0;
    let opener: HTMLElement | null = null;
    const jump = (id: string) => {
      const target = root.querySelector<HTMLElement>(`[id="${CSS.escape(id)}"]`);
      if (!target) return;
      const storyDetails = target.querySelector<HTMLDetailsElement>("details");
      if (storyDetails) storyDetails.open = true;
      target.scrollIntoView({ behavior: reduceMotion.matches ? "instant" : "smooth", block: "start" });
      window.history.replaceState(window.history.state, "", `#${id}`);
    };
    const renderDirectory = () => {
      let count = 0;
      list.replaceChildren();
      const query = input.value.trim().toLowerCase();
      groups.forEach(group => {
        const rows = [...group.querySelectorAll<HTMLElement>(".story")].filter(story => !query || story.dataset["search"]?.toLowerCase().includes(query));
        if (!rows.length) return;
        const section = document.createElement("div");
        section.className = `directory-group ${group.classList.contains("ochre") ? "ochre" : group.classList.contains("crimson") ? "crimson" : "blue"}`;
        const heading = document.createElement("h3");
        heading.textContent = `Journey ${group.dataset["journey"]}`;
        section.append(heading);
        rows.forEach(story => {
          count++;
          const link = document.createElement("a");
          link.href = `#${story.id}`;
          link.textContent = story.dataset["name"] ?? "";
          const location = document.createElement("span");
          location.textContent = `${story.querySelector(".meta span:nth-child(3)")?.textContent ?? ""}  ↗`;
          link.append(location);
          link.addEventListener("click", event => { event.preventDefault(); directory.close(); jump(story.id); }, options);
          section.append(link);
        });
        list.append(section);
      });
      const result = root.querySelector("#result-count");
      if (result) result.textContent = `${count} ${count === 1 ? "place" : "places"}${query ? " found" : ""}`;
      if (!count) {
        const empty = document.createElement("p");
        empty.textContent = "No places match that search. Try another name or region.";
        list.append(empty);
      }
    };
    const showPhoto = (index: number) => {
      photoIndex = (index + photos.length) % photos.length;
      const button = photos[photoIndex];
      const source = button?.querySelector("img");
      const image = root.querySelector<HTMLImageElement>("#lightbox-img");
      const title = root.querySelector("#lightbox-title");
      const caption = root.querySelector("#lightbox-caption");
      if (!button || !source || !image || !title || !caption) return;
      title.textContent = button.dataset["lightbox"] ?? "";
      image.src = source.src;
      image.alt = source.alt;
      caption.innerHTML = button.nextElementSibling?.innerHTML ?? "";
    };
    const imageControls = document.createElement("div");
    imageControls.className = "dt-image-controls";
    for (const [label, symbol, direction] of [["Previous image", "‹", -1], ["Next image", "›", 1]] as const) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", label);
      button.textContent = symbol;
      button.addEventListener("click", () => showPhoto(photoIndex + direction), options);
      imageControls.append(button);
    }
    lightbox.append(imageControls);
    input.addEventListener("input", renderDirectory, options);
    root.addEventListener("click", event => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLElement>("button");
      if (button?.hasAttribute("data-directory")) {
        opener = button; input.value = ""; renderDirectory(); directory.showModal(); input.focus();
      } else if (button?.hasAttribute("data-close")) {
        button.closest("dialog")?.close();
      } else if (button?.hasAttribute("data-lightbox")) {
        opener = button; showPhoto(photos.indexOf(button as HTMLButtonElement)); lightbox.showModal();
      } else if (button?.id === "expand-toggle") {
        const expand = button.getAttribute("aria-pressed") === "false";
        details.forEach(detail => { detail.open = expand; });
        button.setAttribute("aria-pressed", String(expand));
        button.textContent = expand ? "Collapse stories" : "Expand stories";
      } else if (button?.hasAttribute("data-filter-access")) {
        root.querySelectorAll("[data-filter-access]").forEach(control => control.setAttribute("aria-pressed", String(control === button)));
        root.querySelectorAll<HTMLElement>("[data-visit-access]").forEach(link => { link.hidden = button.dataset["filterAccess"] !== "all" && link.dataset["visitAccess"] !== button.dataset["filterAccess"]; });
      }
      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (anchor && !directory.contains(anchor)) { event.preventDefault(); jump(anchor.hash.slice(1)); }
    }, options);
    [directory, lightbox].forEach(dialog => {
      dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
      }, options);
      dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }), options);
    });
    lightbox.addEventListener("keydown", event => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault(); showPhoto(photoIndex + (event.key === "ArrowRight" ? 1 : -1));
      }
    }, options);
    const track = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = root.querySelector<HTMLElement>("#progress");
      if (progress) progress.style.width = `${max > 0 ? Math.min(100, window.scrollY / max * 100) : 0}%`;
      let active = "I";
      groups.forEach(group => { if (group.getBoundingClientRect().top <= window.innerHeight * .32) active = group.dataset["journey"] ?? "I"; });
      root.querySelectorAll<HTMLElement>("[data-jump]").forEach(link => {
        const selected = link.dataset["jump"] === active;
        link.classList.toggle("active", selected);
        if (selected) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(track); };
    window.addEventListener("scroll", schedule, { ...options, passive: true });
    window.addEventListener("resize", schedule, options);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("dt-in-view"); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    root.querySelectorAll(".chapter,.story,.rule").forEach(element => observer.observe(element));
    root.dataset["interactive"] = "true";
    track();
    return () => { abort.abort(); observer.disconnect(); cancelAnimationFrame(frame); imageControls.remove(); directory.close(); lightbox.close(); };
  }, []);
  return <div ref={rootRef} className="dark-tourism-page" dangerouslySetInnerHTML={{ __html: manuscript }} />;
}
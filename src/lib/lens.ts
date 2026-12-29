import { useEffect, useRef } from "react";

const svg = (tag: string, attributes: Record<string, string | number>) => {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, String(value));
  return node;
};

/** Only Chromium can bend what is behind an element. Other browsers keep the frosted glass from the stylesheet. */
const canBend = () =>
  Boolean((navigator as { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands.some((b) => b.brand === "Chromium")) &&
  window.matchMedia("(min-width: 1024px) and (prefers-reduced-transparency: no-preference)").matches;

/**
 * Makes an element refract the page behind it at its edges, as thick glass does.
 * Keep it to small, floating pieces: it is redrawn as the page scrolls.
 */
export function useLens<T extends HTMLElement>(blur = 7, bend = 46) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !canBend()) return;
    const id = `lens-${Math.random().toString(36).slice(2)}`;
    const holder = svg("svg", { width: 0, height: 0, "aria-hidden": "true", style: "position:absolute" });
    document.body.append(holder);

    const draw = () => {
      const w = Math.round(element.offsetWidth);
      const h = Math.round(element.offsetHeight);
      if (!w || !h) return;
      const radius = Math.min(parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0, h / 2);
      const edge = Math.min(20, h / 4);
      // Red moves the picture sideways and green moves it up or down; mid-grey leaves it still.
      const map = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="x"><stop stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="#0f0"/></linearGradient><filter id="s" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="${edge / 2}"/></filter></defs><rect width="${w}" height="${h}"/><rect width="${w}" height="${h}" fill="url(#x)"/><rect width="${w}" height="${h}" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="${edge / 2}" y="${edge / 2}" width="${w - edge}" height="${h - edge}" rx="${Math.max(0, radius - edge / 2)}" fill="#808000" filter="url(#s)"/></svg>`;
      const filter = svg("filter", { id, x: 0, y: 0, width: w, height: h, filterUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" });
      filter.append(
        svg("feImage", { href: `data:image/svg+xml,${encodeURIComponent(map)}`, x: 0, y: 0, width: w, height: h, result: "map" }),
        svg("feDisplacementMap", { in: "SourceGraphic", in2: "map", scale: -bend, xChannelSelector: "R", yChannelSelector: "G" }),
      );
      holder.replaceChildren(filter);
      element.style.setProperty("backdrop-filter", `blur(${blur}px) url(#${id}) saturate(1.7)`);
    };

    const watcher = new ResizeObserver(draw);
    watcher.observe(element);
    return () => {
      watcher.disconnect();
      holder.remove();
      element.style.removeProperty("backdrop-filter");
    };
  }, [blur, bend]);

  return ref;
}

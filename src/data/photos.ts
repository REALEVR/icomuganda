/**
 * The site's own photographs, cropped and compressed in two sizes.
 * Usage: <Photo name="typewriter" alt="..." />
 */
const files = import.meta.glob("../assets/photos/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

export function photoSources(name: string) {
  const large = files[`../assets/photos/${name}-lg.webp`];
  const small = files[`../assets/photos/${name}-sm.webp`];
  if (!large && !small) console.error(`No photo called "${name}"`);
  return { large, small };
}

import { ModIcon } from "@/components/ModIcon";
import { Islet } from "@/components/mods/Islet";
import icons from "@/data/mod-icons.json";

const localIcons = new Set(icons);

export function EntryIcon({ slug, title, category }: { slug: string; title: string; category?: string }) {
  return (
    <span className="item-slot">
      {localIcons.has(slug)
        ? <ModIcon name={title} iconUrl={`/icons/${slug}.webp`} size={64} decorative />
        : <Islet slug={category ?? "libraries"} />}
    </span>
  );
}

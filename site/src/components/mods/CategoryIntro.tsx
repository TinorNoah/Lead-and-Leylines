/** Category intros come from markdown docs; `[Name](slug.md)` links become buttons that pick that category. */
export function CategoryIntro({ text, onSelect }: { text: string; onSelect: (slug: string) => void }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const link = /^\[([^\]]+)\]\(([\w-]+)\.md\)$/.exec(part);
    if (!link) return part.replace(/^\[([^\]]+)\]\([^)]+\)$/, "$1");
    return (
      <button key={index} type="button" className="text-link" onClick={() => onSelect(link[2]!)}>
        {link[1]}
      </button>
    );
  });
}

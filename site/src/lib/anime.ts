// Lazy-loaded memoized accessor for animejs so initial route JS avoids eager animation runtime bytes.
type AnimeModule = typeof import("animejs");

let animePromise: Promise<AnimeModule> | null = null;

export function loadAnime(): Promise<AnimeModule> {
  if (!animePromise) {
    animePromise = import("animejs");
  }
  return animePromise;
}

export function prefetchAnime(): void {
  if (typeof window === "undefined") return;
  void loadAnime();
}

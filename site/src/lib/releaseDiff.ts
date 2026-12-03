export type ModStub = {
  file: string;
  name: string;
  category: string;
  category_title: string;
  side: string;
};

export type ReleaseHistoryEntry = {
  tag: string;
  version: string;
  date: string;
  url: string;
  modCount: number;
  added: ModStub[];
  removed: ModStub[];
};

export type RangeDiffResult = {
  fromEntry: ReleaseHistoryEntry;
  toEntry: ReleaseHistoryEntry;
  added: ModStub[];
  removed: ModStub[];
  netDelta: number;
};

export function diffModCatalogs(
  prevMods: ModStub[],
  nextMods: ModStub[],
): { added: ModStub[]; removed: ModStub[]; netDelta: number } {
  const prevMap = new Map(prevMods.map((m) => [m.file, m]));
  const nextMap = new Map(nextMods.map((m) => [m.file, m]));

  const added: ModStub[] = [];
  const removed: ModStub[] = [];

  for (const mod of nextMods) {
    if (!prevMap.has(mod.file)) {
      added.push(mod);
    }
  }
  for (const mod of prevMods) {
    if (!nextMap.has(mod.file)) {
      removed.push(mod);
    }
  }

  added.sort((a, b) => a.name.localeCompare(b.name));
  removed.sort((a, b) => a.name.localeCompare(b.name));

  return {
    added,
    removed,
    netDelta: added.length - removed.length,
  };
}

export function computeRangeDiff(
  entries: ReleaseHistoryEntry[],
  fromTag: string,
  toTag: string,
): RangeDiffResult | null {
  if (entries.length === 0) return null;
  let fromIdx = entries.findIndex((e) => e.tag === fromTag);
  let toIdx = entries.findIndex((e) => e.tag === toTag);

  if (fromIdx < 0) fromIdx = Math.max(0, entries.length - 2);
  if (toIdx < 0) toIdx = entries.length - 1;
  if (fromIdx > toIdx) {
    [fromIdx, toIdx] = [toIdx, fromIdx];
  }

  const fromEntry = entries[fromIdx]!;
  const toEntry = entries[toIdx]!;

  const netAdded = new Map<string, ModStub>();
  const netRemoved = new Map<string, ModStub>();

  for (let i = fromIdx + 1; i <= toIdx; i += 1) {
    const entry = entries[i]!;
    for (const mod of entry.added) {
      if (netRemoved.has(mod.file)) {
        netRemoved.delete(mod.file);
      } else {
        netAdded.set(mod.file, mod);
      }
    }
    for (const mod of entry.removed) {
      if (netAdded.has(mod.file)) {
        netAdded.delete(mod.file);
      } else {
        netRemoved.set(mod.file, mod);
      }
    }
  }

  const added = [...netAdded.values()].sort((a, b) => a.name.localeCompare(b.name));
  const removed = [...netRemoved.values()].sort((a, b) => a.name.localeCompare(b.name));

  return {
    fromEntry,
    toEntry,
    added,
    removed,
    netDelta: added.length - removed.length,
  };
}

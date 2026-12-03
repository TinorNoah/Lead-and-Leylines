"use client";

import { Drawer } from "vaul";

import { FilterSidebar } from "@/components/FilterSidebar";
import { Button } from "@/components/ui/button";
import type { CategorySummary } from "@/lib/types";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resultCount: number;
  totalModCount: number;
  categories: CategorySummary[];
  categoryCounts: Map<string, number>;
  selectedCategory: string;
  selectedSide: string;
  selectedTags: string[];
  tagCounts: Array<[string, number]>;
  tagVocabulary: Record<string, string>;
  tagQuery: string;
  onTagQueryChange: (value: string) => void;
  onCategory: (slug: string) => void;
  onSide: (side: string) => void;
  onToggleTag: (tag: string) => void;
  onClearTags: () => void;
  onReset: () => void;
};

export function MobileFilterSheet(props: Props) {
  const { open, onOpenChange, resultCount, onReset, ...filterProps } = props;

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/45" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 flex max-h-[88vh] flex-col rounded-t-lg border-t border-rule bg-surface outline-none">
          <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-rule-strong" />
          <div className="flex items-center justify-between border-b border-rule px-4 pb-3 pt-2">
            <Drawer.Title className="font-display text-xl font-medium text-foreground">
              Filter mods
            </Drawer.Title>
            <button
              type="button"
              className="font-mono text-xs text-vermilion hover:underline"
              onClick={onReset}
            >
              Reset all
            </button>
          </div>
          <div className="overflow-y-auto px-4 py-4">
            <FilterSidebar
              {...filterProps}
              showSideFilter
              layoutIdPrefix="mobile-sidebar"
              className="border-0 bg-transparent p-0"
            />
          </div>
          <div className="border-t border-rule p-4">
            <Button className="w-full" onClick={() => onOpenChange(false)}>
              Show {resultCount} matching mods
            </Button>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

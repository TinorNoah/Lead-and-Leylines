"use client";

import type { RefObject } from "react";
import { Drawer } from "vaul";

import { FilterSidebar, type FilterProps } from "@/components/FilterSidebar";

type Props = FilterProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resultCount: number;
  onReset: () => void;
  returnFocusRef: RefObject<HTMLElement | null>;
};

export function MobileFilterSheet({ open, onOpenChange, resultCount, onReset, returnFocusRef, ...filterProps }: Props) {
  return (
    // noBodyStyles: vaul would otherwise put iPhones back at the old scroll position on close.
    <Drawer.Root open={open} onOpenChange={onOpenChange} autoFocus noBodyStyles>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/55" />
        <Drawer.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocusRef.current?.focus({ preventScroll: true });
          }}
          className="filter-sheet"
        >
          <div className="filter-sheet-top">
            <Drawer.Title className="mode-display">Filter mods</Drawer.Title>
            <button type="button" className="text-link" onClick={onReset}>
              Clear all
            </button>
          </div>
          <div className="filter-sheet-body">
            <FilterSidebar {...filterProps} sheet />
          </div>
          <div className="filter-sheet-end">
            <button type="button" className="isl-btn w-full justify-center" onClick={() => onOpenChange(false)}>
              Show {resultCount} {resultCount === 1 ? "mod" : "mods"}
            </button>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

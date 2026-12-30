"use client";

import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";

import { kindLabel, queryLimit, referenceUrl } from "@/lib/reference";

type Filters = Record<string, string>;

export function SearchBox({ filters }: { filters: Filters }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [pending, startTransition] = useTransition();
  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (event.key !== "/" || event.altKey || event.ctrlKey || event.metaKey ||
          (event.target as HTMLElement).closest("input,textarea,select,[contenteditable]")) return;
      event.preventDefault();
      input.current?.select();
    }
    window.addEventListener("keydown", focusSearch);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("keydown", focusSearch);
    };
  }, []);

  useEffect(() => {
    const field = input.current;
    if (!timer.current && field && field.value.trim().replace(/\s+/g, " ") !== filters.q) {
      field.value = filters.q;
    }
  }, [filters.q]);

  function search(q: string) {
    clearTimeout(timer.current);
    timer.current = undefined;
    startTransition(() => router.replace(referenceUrl({ ...filters, q }), { scroll: false }));
  }

  return (
    <form className="ref-search" role="search" action="/reference" aria-busy={pending}
      onSubmit={event => { event.preventDefault(); search(input.current!.value); }}>
      {Object.entries(filters).map(([key, value]) => key !== "q" && value &&
        <input type="hidden" key={key} name={key} value={value} />)}
      <label>
        <Search aria-hidden />
        <input type="search" name="q" ref={input} defaultValue={filters.q} maxLength={queryLimit}
          autoComplete="off" aria-label="Search the reference" placeholder="Mod, category or ID"
          onChange={event => {
            const q = event.currentTarget.value;
            clearTimeout(timer.current);
            timer.current = setTimeout(() => search(q), 180);
          }}
        />
        <kbd>/</kbd>
      </label>
      <button type="button" className="ref-clear" aria-label="Clear search" onClick={() => {
        input.current!.value = "";
        input.current!.focus();
        search("");
      }}><X aria-hidden size={20} /></button>
      <button className="isl-btn" type="submit">Search</button>
    </form>
  );
}

export function FilterSelect({ filters, name, label, options }: {
  filters: Filters; name: string; label: string; options: string[][];
}) {
  const router = useRouter();
  return (
    <select className="field" aria-label={label} value={filters[name] ?? ""}
      onChange={event => router.push(referenceUrl({ ...filters, [name]: event.target.value }), { scroll: false })}>
      <option value="">{label}</option>
      {options.map(([value, title]) => <option key={value} value={value}>{title ?? kindLabel(value)}</option>)}
    </select>
  );
}

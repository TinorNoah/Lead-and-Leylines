"use client";

import { Check, Link2 } from "lucide-react";
import { useEffect, useState } from "react";

export function Contents({ sections }: { sections: { title: string; id: string }[] }) {
  const [active, setActive] = useState("overview");
  useEffect(() => {
    const elements = sections.map(s => document.getElementById(s.id)!);
    function update() {
      const top = elements.filter(el => el.getBoundingClientRect().top <= 130).at(-1);
      setActive(top?.id ?? "overview");
    }
    const target = document.getElementById(location.hash.slice(1) || "overview");
    target?.querySelector("mark")?.scrollIntoView({ block: "center" });
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);
  return (
    <nav aria-label="On this page">
      {sections.map(s => (
        <a href={`#${s.id}`} key={s.id} aria-current={active === s.id ? "location" : undefined}>{s.title}</a>
      ))}
    </nav>
  );
}

export function CopyLink({ section }: { section: string }) {
  const [message, setMessage] = useState("");
  async function copy() {
    const url = new URL(location.pathname, location.origin);
    url.hash = section;
    try {
      await navigator.clipboard.writeText(url.href);
      setMessage("Copied");
    } catch {
      location.hash = section;
      setMessage("Copy the address bar link");
    }
    setTimeout(() => setMessage(""), 2500);
  }
  return (
    <button type="button" onClick={copy} aria-label="Copy section link" title="Copy section link">
      {message === "Copied" ? <Check size={18} /> : <Link2 size={18} />}
      <span aria-live="polite">{message}</span>
    </button>
  );
}

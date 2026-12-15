"use client";

import { useEffect, useState } from "react";

type NavItem = { label: string; href: string };

export function SiteHeader({ items, cv }: { items: NavItem[]; cv: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-300 ease-out ${
        scrolled ? "border-line bg-ink/75 backdrop-blur-xl" : "border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between">
        <a href="#top" className="pressable text-sm font-medium tracking-[-0.01em]">
          Lucas Pires Simão
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
          {items.map((item) => (
            <a key={item.href} href={item.href} className="link-draw text-sm text-muted hover:text-bone">
              {item.label}
            </a>
          ))}
        </nav>

        <a href={cv} className="btn-ghost !px-4 !py-2">
          CV <span aria-hidden>↗</span>
        </a>
      </div>
    </header>
  );
}

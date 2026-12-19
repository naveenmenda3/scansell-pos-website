"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

type NavLink = { href: string; label: string };

export function MobileMenu({
  solutions,
  industries,
  countries,
}: {
  solutions: NavLink[];
  industries: NavLink[];
  countries: NavLink[];
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const item = "block rounded-lg px-3 py-2.5 text-[0.95rem] font-medium text-ink/85 hover:bg-hi";
  const group = "tag mt-7 px-3 text-ink/50";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-10 place-items-center rounded-xl border-2 border-ink bg-hi text-ink transition hover:bg-white"
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>
      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-t-2 border-ink bg-white px-4 pb-12 pt-4"
        >
          <ul className="space-y-1">
            {[
              { href: "/download", label: "Download free" },
              { href: "/features", label: "Features" },
              { href: "/guides", label: "Guides" },
              { href: "/faq", label: "FAQ" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close} className={`${item} text-lg font-extrabold`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className={group}>Solutions</p>
          <ul className="mt-2 grid grid-cols-1 gap-0.5 sm:grid-cols-2">
            {solutions.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close} className={item}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className={group}>Shop types</p>
          <ul className="mt-2 grid grid-cols-1 gap-0.5 sm:grid-cols-2">
            {industries.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close} className={item}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className={group}>Countries</p>
          <ul className="mt-2 grid grid-cols-1 gap-0.5 sm:grid-cols-2">
            {countries.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close} className={item}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}

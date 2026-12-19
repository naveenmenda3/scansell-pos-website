"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Milliseconds until the next local midnight: the countdown restarts every day. */
function msUntilMidnight(): number {
  const now = new Date();
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return next.getTime() - now.getTime();
}

const pad = (n: number) => String(n).padStart(2, "0");

function Digits({ ms }: { ms: number | null }) {
  const total = ms === null ? null : Math.max(0, Math.floor(ms / 1000));
  const parts =
    total === null
      ? ["--", "--", "--"]
      : [pad(Math.floor(total / 3600)), pad(Math.floor((total % 3600) / 60)), pad(total % 60)];
  return (
    <span className="inline-flex items-center gap-1 font-mono text-sm font-bold tabular-nums" aria-hidden={total === null}>
      {parts.map((p, i) => (
        <span key={i} className="inline-flex items-center gap-1">
          <span className="rounded-md bg-hi px-1.5 py-0.5 text-ink">{p}</span>
          {i < 2 ? <span className="text-hi/60">:</span> : null}
        </span>
      ))}
    </span>
  );
}

/**
 * New-user offer strip at the very top of every page. The visible countdown
 * restarts every local midnight. It is filled in after mount, so the
 * prerendered HTML stays static and identical for every visitor.
 */
export function OfferBanner({
  headline,
  href,
}: {
  headline: string;
  /** Play Store link with attribution. */
  href: string;
}) {
  const [ms, setMs] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setMs(msUntilMidnight());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <aside aria-label="New user offer" className="on-ink dots-ink bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-2.5 text-center sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-sm font-semibold sm:text-[0.95rem]">
          <span className="size-2 shrink-0 animate-pulse-dot rounded-full bg-hi" aria-hidden />
          <span className="tag hidden text-hi sm:inline">New users</span>
          <span>{headline}</span>
        </p>
        <p className="flex items-center gap-2 text-xs text-white/70 sm:text-sm">
          <span>Today’s offer resets in</span>
          <Digits ms={ms} />
        </p>
        <div className="flex items-center gap-3">
          <a
            href={href}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-1.5 rounded-full bg-hi px-4 py-1.5 text-sm font-bold text-ink transition hover:bg-white"
          >
            Get the offer
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
          <Link href="/faq#offer" className="text-xs text-white/60 underline decoration-white/30 underline-offset-2 hover:text-white">
            How it works
          </Link>
        </div>
      </div>
    </aside>
  );
}

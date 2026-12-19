import Image from "next/image";
import Link from "next/link";

export function Logo({ tone = "dark" }: { tone?: "light" | "dark" }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5 rounded-lg" aria-label="ScanSell POS home">
      <Image
        src="/brand/scansell-icon.svg"
        alt=""
        width={40}
        height={40}
        unoptimized
        className="size-10 rounded-[11px] shadow-[2px_2px_0_var(--color-ink)] transition-transform group-hover:-rotate-3"
      />
      <span className={`text-[1.2rem] font-extrabold leading-none tracking-tight ${tone === "light" ? "text-white" : "text-ink"}`}>
        ScanSell
        <span className="tag ml-1.5 rounded bg-hi px-1.5 py-0.5 align-[0.12em] text-[0.65rem] text-ink">POS</span>
      </span>
    </Link>
  );
}

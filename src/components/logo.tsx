import Image from "next/image";
import Link from "next/link";

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 rounded-lg"
      aria-label="ScanSell POS home"
    >
      <Image
        src="/brand/scansell-icon.svg"
        alt=""
        width={36}
        height={36}
        unoptimized
        className="size-9 rounded-[10px] shadow-lg shadow-black/30 ring-1 ring-white/10 transition-transform group-hover:-rotate-3"
      />
      <span
        className={`text-[1.15rem] font-extrabold tracking-tight ${tone === "light" ? "text-white" : "text-ink"}`}
      >
        ScanSell<span className={tone === "light" ? "text-scan" : "text-ledger"}> POS</span>
      </span>
    </Link>
  );
}

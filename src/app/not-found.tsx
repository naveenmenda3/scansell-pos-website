import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="hero-bg relative overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
      <Container className="relative flex min-h-[60vh] flex-col items-start justify-center py-24">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">This page isn’t on the shelf.</h1>
        <p className="mt-5 max-w-xl text-lg text-slate-300">
          The page you were looking for has moved or never existed. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {[
            ["/", "Home"],
            ["/features", "Features"],
            ["/download", "Download"],
            ["/guides", "Guides"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-full border border-white/15 px-5 py-2.5 font-semibold text-white transition hover:border-scan hover:text-scan"
            >
              {label}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

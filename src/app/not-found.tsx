import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="dots-yellow bg-wash">
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
          This page isn’t on the <span className="mark">shelf.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink-3">The page you were looking for has moved or never existed. Try one of these instead.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {[
            ["/", "Home"],
            ["/features", "Features"],
            ["/download", "Download"],
            ["/guides", "Guides"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="btn btn-line bg-white">
              {label}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

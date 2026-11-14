import Image from "next/image";
import { playStoreLink } from "@/config/site";

type Props = {
  /** Where the button sits; sent to Play Console as utm_campaign. */
  placement: string;
  size?: "md" | "lg";
  className?: string;
};

/**
 * Official "Get it on Google Play" badge (Google's artwork, unmodified apart
 * from trimming the transparent margin). Google brand rules require the
 * official badge rather than a look-alike button.
 */
export function PlayBadge({ placement, size = "md", className = "" }: Props) {
  const height = size === "lg" ? 64 : 52;
  const width = Math.round((564 / 168) * height);
  return (
    <a
      href={playStoreLink(placement)}
      target="_blank"
      rel="noopener"
      className={`inline-block rounded-[10px] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_rgba(45,212,191,0.6)] ${className}`}
      aria-label="Get ScanSell POS on Google Play"
    >
      <Image
        src="/badges/google-play.png"
        alt="Get it on Google Play"
        width={width}
        height={height}
        style={{ height, width: "auto" }}
      />
    </a>
  );
}

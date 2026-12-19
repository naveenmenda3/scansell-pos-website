import QRCode from "qrcode";
import { playStoreLink } from "@/config/site";

/**
 * QR code to the Play listing, drawn as inline SVG at build time, so desktop
 * visitors can scan it and install on their phone.
 */
export function PlayQr({ size = 132, className = "" }: { size?: number; className?: string }) {
  const qr = QRCode.create(playStoreLink("qr_code"), { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  let d = "";
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (qr.modules.get(y, x)) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  return (
    <svg
      viewBox={`-2 -2 ${n + 4} ${n + 4}`}
      width={size}
      height={size}
      role="img"
      aria-label="QR code: scan with your phone to open ScanSell POS on Google Play"
      className={`rounded-xl border-2 border-ink bg-white ${className}`}
      shapeRendering="crispEdges"
    >
      <path d={d} fill="#141414" />
    </svg>
  );
}

"""Rebuild the website's images from the December 2026 "ink & highlighter" set.

Reads (never writes) from the workspace:
  marketing/play-store-2026-12/logo/      the logo, "the Slip"
  marketing/play-store-2026-12/upload/    the eight Play store slides
  marketing/video/reel/public/app/        real app screens, captured by the app's own test

Writes only inside scansell-website:
  public/brand/*        logo files
  public/screens/*.webp real app screens (phone mock-ups are drawn in CSS)
  public/store/*.webp   the eight store slides
  src/app/icon.png, favicon.ico, apple-icon.png   the icon Google shows beside the site

Run from scansell-website:  python scripts/build_assets.py
"""
import pathlib, shutil
from PIL import Image

SITE = pathlib.Path(__file__).resolve().parent.parent
WS = SITE.parent
LOGO = WS / "marketing/play-store-2026-12/logo"
SLIDES = WS / "marketing/play-store-2026-12/upload"
SCREENS = WS / "marketing/video/reel/public/app"

# Real screens used on the site. Left out on purpose: the two paywall screens
# (they show test-store prices) and the Pro upsell variants of the home screen.
USE = ["home", "scan", "checkout_cash", "paid", "products", "low_stock", "customers",
       "debts", "reports", "reports_2", "close_day", "sales", "receipt", "split",
       "parked", "inventory", "more"]


def save_webp(im: Image.Image, path: pathlib.Path, width: int, q: int = 84):
    path.parent.mkdir(parents=True, exist_ok=True)
    h = round(im.height * width / im.width)
    im.convert("RGB").resize((width, h), Image.LANCZOS).save(path, "WEBP", quality=q, method=6)
    print(f"  {path.relative_to(SITE)}  {width}x{h}  {path.stat().st_size // 1024} KB")


def icons():
    print("icons")
    tile = Image.open(LOGO / "scansell_icon_1024.png").convert("RGBA")
    brand = SITE / "public/brand"
    brand.mkdir(parents=True, exist_ok=True)
    for size in (512, 192):
        tile.resize((size, size), Image.LANCZOS).save(brand / f"icon-{size}.png", optimize=True)
    shutil.copy(LOGO / "scansell_icon.svg", brand / "scansell-icon.svg")
    app = SITE / "src/app"
    # Google needs a favicon whose side is a multiple of 48 px; 192 is the
    # one it renders sharply in results. The .ico covers older browsers.
    tile.resize((192, 192), Image.LANCZOS).save(app / "icon.png", optimize=True)
    tile.resize((180, 180), Image.LANCZOS).convert("RGB").save(app / "apple-icon.png", optimize=True)
    tile.resize((256, 256), Image.LANCZOS).save(app / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    for f in ("icon.png", "apple-icon.png", "favicon.ico"):
        print(f"  src/app/{f}  {(app / f).stat().st_size // 1024} KB")


def screens():
    print("screens")
    out = SITE / "public/screens"
    if out.exists():
        shutil.rmtree(out)
    for name in USE:
        save_webp(Image.open(SCREENS / f"{name}.png"), out / f"{name.replace(chr(95), chr(45))}.webp", 720)
    # The printed 80 mm receipt is a different shape (no phone), so keep it wider.
    save_webp(Image.open(SCREENS / "receipt_print.png"), out / "receipt-print.webp", 576, 88)


def slides():
    print("store slides")
    out = SITE / "public/store"
    if out.exists():
        shutil.rmtree(out)
    for f in sorted(SLIDES.glob("0*.png")):
        save_webp(Image.open(f), out / (f.stem.replace(chr(95), chr(45)) + ".webp"), 720)


if __name__ == "__main__":
    icons()
    screens()
    slides()
    old = SITE / "public/screenshots"
    if old.exists():
        shutil.rmtree(old)
        print("removed old public/screenshots (navy-era UI)")

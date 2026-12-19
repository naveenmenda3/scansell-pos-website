# ScanSell website: content guide

Read this before you edit any page copy in `src/content/`. Every claim on the
site must match the Android app as it ships today. Sources:
`scansell_pos/docs/FEATURE_INVENTORY.md` and `scansell_pos/docs/store/listing.md`.
False claims hurt rankings (Google's helpful-content and spam policies) and can
break Google Play's policy on misleading store links.

## 1. Facts you may state

**Product**
- ScanSell POS is a free point of sale (POS) and cash register app for **Android**,
  on Google Play (package `com.scansellpos.app`). Store titles: "ScanSell POS: Cash
  Register" (US), "ScanSell EPOS: Till & Stock" (UK), "ScanSell POS: Billing & Stock" (India).
- **Free to start, optional Pro.** Selling, scanning, stock, customers, receipts and
  printing are free with no time limit and **no ads**. ScanSell Pro (monthly or
  yearly subscription, or a one-time Lifetime purchase, bought in the app) adds:
  full reports (any period, comparisons, exports), end-of-day closing and Z reports,
  product import (CSV, Google Sheets), CSV/PDF data export, creating encrypted
  backups, barcode labels and price tags, receipt logo/footer/payment QR, auto-print
  and extra copies, A4/Letter invoice PDF, variants, bundles/recipes, price lists and
  the restock list. Free limits: 100 products, 20 photos, 1 parked sale, 3 sale
  templates, 5 open store-credit accounts.
- **Restoring a backup is always free**, also after Pro ends. Never say backups or
  imports are free.
- Never say "every feature is free", "no subscription" or "no in-app purchase".
  Never state Pro prices: they come from Google Play and differ by country.
- **Offline first.** Selling, stock, receipts and reports work with no internet.
  Data is stored on the phone or tablet. Internet is only needed for the optional
  Google sign-in and for Google Sheets import.
- **No sign-up needed** to use it. A Google account sign-in is optional.
- Languages: English, Deutsch, Français, हिन्दी, తెలుగు, ಕನ್ನಡ, தமிழ்.
- Country set-up picks currency, tax system, payment methods, paper size and date
  format: US, UK, Ireland, Canada, Australia, New Zealand, Germany, France, India.

**Checkout**
- Barcode and QR scanning with the phone camera, including continuous scanning.
- Bluetooth and USB barcode scanners (keyboard / HID mode).
- Product search, Quick Sale for items with no barcode, quick-add buttons.
- Hold (park) a sale and resume it later; sale templates.
- Item and order discounts, tips, automatic change calculation, cash rounding
  where the country uses it.
- Payment methods: cash, card, bank transfer, store credit, split payments, plus
  local ones from the country profile (for example UPI in India).
  **ScanSell records the payment method; it does not process card payments.**
  Card payments go through the shop's own card terminal.
- **QR Pay:** shows the shop's payment QR (for example a UPI QR) at checkout. The
  app cannot verify that money arrived; the cashier confirms.
- Pay later / part-paid sales.
- Receipt review before saving. Refunds and voids are saved as new reversal
  records (sales are never edited or deleted).

**Inventory**
- Products with photos, SKUs, several barcodes per item, variants (for example
  size and colour), units (each, kg, g, litre…), categories with colours.
- Bundles / recipes (assemblies) that deduct their components from stock.
- Live stock levels, low-stock alerts, restock list grouped by supplier, suppliers.
- Receive stock (multi-item documents), stocktake, stock adjustment with a reason,
  full stock movement history.
- CSV import with a preview and a sample file; CSV export.
- Google Sheets import from a shared sheet link.

**Tax and receipts**
- Sales tax (US), VAT (UK, EU), GST (India, Australia, Canada, NZ).
  Tax-inclusive or tax-exclusive prices, several rates, tax groups, tax summary report.
- India: GST with CGST / SGST / IGST, GSTIN on receipts.
- Business details and tax numbers (VAT number, GSTIN, ABN…) on every receipt.
- Print on **58 mm and 80 mm Bluetooth thermal receipt printers (ESC/POS)**.
- Share receipts as PDF by email, WhatsApp or any messaging app; reprint.
- Receipt logo, custom footer, payment QR and barcode on the receipt.

**Labels**
- Barcode labels, QR labels and shelf price tags, batch printing, PDF for
  Letter/A4 sticker sheets or label rolls.

**Customers**
- Customer list, customer types, price lists (for example wholesale or regular).
- Purchase history, customer ledger, store credit / tab (khata / udhaar),
  repayments, list of open and overdue debts.

**Reports**
- Daily, weekly, monthly sales; best sellers; profit; tax; payment methods.
- End-of-day closing with cash count, pay-ins and pay-outs, numbered Z reports.
- Export to CSV and PDF.

**Data and security**
- Encrypted backup files (AES-256) that you keep. Save them anywhere, including
  Google Drive, through the phone's file picker, and restore them on a new phone.
- Optional app lock with PIN or fingerprint.

## 2. Never claim (not built, or not true)

- An iPhone / iOS app, App Store, web app, or Windows/Mac app.
- Syncing several phones or tills, a cloud dashboard, or a web back office.
- Automatic cloud backup.
- Card payment processing, card readers, or payment gateways.
- Shopify, WooCommerce or other online store integration.
- Staff accounts, employee permissions, timesheets.
- Restaurant tables, kitchen display, or kitchen printing.
- Loyalty points, gift cards, e-commerce.
- Certified fiscal cash register: **no German TSE (KassenSichV), no French NF525**,
  no Indian e-invoice (IRN) generation.
- Ratings, review counts, download numbers, "trusted by X shops", testimonials,
  or customer names. Add real ones only when they exist.
- Competitor brand names. Say "subscription POS systems", not a brand.
- That it is "free forever". Say "free" and "no subscription".

## 3. Writing rules

- Plain, specific English. Write for a shop owner, not a marketer.
- One H1 per page, holding the main keyword. Use keyword variants in H2s naturally.
  Never stuff keywords.
- Titles ≤ 45 characters (the site adds " | ScanSell POS"). Meta descriptions
  140–155 characters.
- Prefer real detail (58 mm printers, CSV columns, Z report) over adjectives.
- Tax and legal topics: explain in general terms, and tell readers to check
  current rules with their accountant or tax office.

## 4. URL map (use these for `related` links)

| Path | Page |
|---|---|
| `/` | Home: free POS app |
| `/features` | All features |
| `/faq` | FAQ |
| `/download` | Download for Android |
| `/guides` | Guides index |
| `/pos-system-for-small-business` | POS system for small business |
| `/inventory-management-app` | Inventory and stock management app |
| `/barcode-scanner-pos` | Barcode scanner POS |
| `/billing-app` | Billing app with GST (India) |
| `/cash-register-app` | Cash register app |
| `/epos-till-system` | EPOS till app (UK) |
| `/offline-pos` | Offline POS |
| `/receipt-printer-app` | Bluetooth receipt printer app |
| `/pos-app-for-android` | POS app for Android |
| `/barcode-label-maker` | Barcode labels and price tags |
| `/industries` | Industries index |
| `/industries/food-truck-pos` | Food trucks |
| `/industries/retail-store-pos` | Retail stores |
| `/industries/cafe-pos` | Cafés and coffee shops |
| `/industries/market-stall-pos` | Market stalls, fairs, pop-ups |
| `/industries/grocery-store-pos` | Grocery and convenience stores |
| `/industries/kirana-store-billing` | Kirana stores (India) |
| `/industries/bakery-pos` | Bakeries |
| `/industries/boutique-pos` | Clothing boutiques and gift shops |
| `/guides/how-to-choose-a-pos-system` | Guide |
| `/guides/set-up-a-till-for-a-market-stall` | Guide |
| `/guides/make-a-gst-invoice-on-your-phone` | Guide |
| `/guides/inventory-management-for-small-shops` | Guide |
| `/guides/print-receipts-from-android-bluetooth-printer` | Guide |

## 5. New-user offer banner

The strip at the top of every page (`src/components/offer-banner.tsx`, text and
on/off switch in `siteConfig.offer`) advertises a new-user discount on the
yearly plan plus a free trial.

- Only keep `offer.enabled: true` while the matching **new-customer offer
  exists in Google Play Console** (Monetize → Subscriptions → yearly plan →
  offers). The app shows a trial or discount only as Google Play returns it.
- The percentage may be stated; **never state an actual price** (rule in §1).
- The countdown restarts every local midnight and says "resets in", not "ends
  in": it is not a Google Play deadline. Do not reword it as a real expiry
  unless the offer really ends then.
- Keep the FAQ answer "How does the new-user offer work?" (`id: "offer"`) in
  step with whatever the Play offer really is.

import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  ChartColumn,
  Languages,
  Printer,
  ScanBarcode,
  ShieldCheck,
  Tags,
  Users,
} from "lucide-react";

/** Every item here is a shipped feature (scansell_pos/docs/FEATURE_INVENTORY.md). */
export type FeatureGroup = {
  id: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  items: string[];
  image: string;
  imageAlt: string;
};

export const featureGroups: FeatureGroup[] = [
  {
    id: "checkout",
    icon: ScanBarcode,
    title: "Fast checkout",
    summary: "Scan, tap or search. Ring up a sale in seconds, even with a queue at the counter.",
    items: [
      "Barcode and QR scanner using the phone camera, with continuous scanning",
      "Works with Bluetooth and USB barcode scanners",
      "Quick Sale for items without a barcode",
      "Hold a sale and resume it later; save sale templates",
      "Item and order discounts, tips and automatic change",
      "Cash, card, bank transfer, store credit and split payments",
      "QR Pay: show your payment QR (for example UPI) at checkout",
    ],
    image: "/screens/checkout-cash.webp",
    imageAlt: "ScanSell POS checkout screen with items, quantities and a Complete sale button",
  },
  {
    id: "inventory",
    icon: Boxes,
    title: "Inventory & stock control",
    summary: "Know what is on the shelf, what is running low and what to reorder.",
    items: [
      "Products with photos, SKUs and several barcodes each (variants with Pro)",
      "Bundles and recipes that deduct their components (Pro)",
      "Live stock levels and low-stock alerts, plus a restock list by supplier (Pro)",
      "Receive stock, stocktakes and adjustments with a reason",
      "Full stock movement history for every product",
      "Import products from CSV or a Google Sheet (Pro)",
    ],
    image: "/screens/products.webp",
    imageAlt: "ScanSell POS inventory list showing products, prices and stock levels",
  },
  {
    id: "receipts",
    icon: Printer,
    title: "Tax & receipts",
    summary: "Sales tax, VAT or GST done right, with receipts your customers can keep.",
    items: [
      "Sales tax, VAT and GST, tax-inclusive or tax-exclusive prices",
      "Several tax rates and tax groups, with a tax summary report",
      "India GST with CGST, SGST and IGST",
      "Print on 58 mm and 80 mm Bluetooth thermal printers",
      "Share receipts as PDF by email, WhatsApp or any messaging app",
      "Your tax number on every receipt; logo, custom footer and payment QR with Pro",
    ],
    image: "/screens/receipt.webp",
    imageAlt: "ScanSell POS sales history with receipts and payment methods",
  },
  {
    id: "customers",
    icon: Users,
    title: "Customers & store credit",
    summary: "Remember your regulars and keep every tab, khata or credit sale in order.",
    items: [
      "Customer list with purchase history",
      "Store credit and pay-later sales with a customer ledger",
      "Open and overdue debts at a glance, with repayments",
      "Price lists for wholesale or regular customers (Pro)",
    ],
    image: "/screens/customers.webp",
    imageAlt: "ScanSell POS customer list with balances and purchase history",
  },
  {
    id: "reports",
    icon: ChartColumn,
    title: "Reports & end of day",
    summary: "See today’s takings free; with Pro, your best sellers, real profit and how each period compares, then close the day.",
    items: [
      "Today’s sales, orders and items on the home screen (free)",
      "Daily, weekly, monthly and custom reports compared with the period before (Pro)",
      "Best sellers, profit, tax and payment method reports (Pro)",
      "End-of-day cash count with pay-ins, pay-outs and numbered Z reports (Pro)",
      "Export reports to CSV and PDF (Pro)",
    ],
    image: "/screens/reports.webp",
    imageAlt: "ScanSell POS sales report with totals and a chart",
  },
  {
    id: "labels",
    icon: Tags,
    title: "Barcode labels & price tags (Pro)",
    summary: "Make your own barcodes and shelf tags for products that don’t have one.",
    items: [
      "Barcode labels, QR labels and shelf price tags",
      "Batch printing for many products at once",
      "PDF for Letter or A4 sticker sheets and label rolls",
    ],
    image: "/screens/scan.webp",
    imageAlt: "ScanSell POS scanning a product barcode with the phone camera",
  },
  {
    id: "privacy",
    icon: ShieldCheck,
    title: "Offline, private & secure",
    summary: "Your sales data lives on your device. No internet needed to sell.",
    items: [
      "Works 100% offline: selling, stock, receipts and reports",
      "No sign-up needed and no ads",
      "Encrypted backup files you keep, on Google Drive or anywhere you like (creating is Pro; restoring is always free)",
      "Optional app lock with PIN or fingerprint",
    ],
    image: "/screens/more.webp",
    imageAlt: "ScanSell POS encrypted backup screen working offline",
  },
  {
    id: "global",
    icon: Languages,
    title: "Made for your country",
    summary: "Currency, tax system, payment methods and paper size set for where you trade.",
    items: [
      "Ready for the US, UK, Ireland, Canada, Australia, New Zealand, Germany, France and India",
      "English, Deutsch, Français, हिन्दी, తెలుగు, ಕನ್ನಡ and தமிழ்",
      "Local payment methods, such as UPI in India",
      "Business IDs on receipts: VAT number, GSTIN, ABN and more",
    ],
    image: "/screens/home.webp",
    imageAlt: "ScanSell POS home screen with today's sales, orders and items sold",
  },
];

/** Short list for structured data (SoftwareApplication.featureList). */
export const featureList: string[] = [
  "Barcode and QR code scanning with the phone camera",
  "Bluetooth and USB barcode scanner support",
  "Inventory and stock management with low-stock alerts",
  "Sales tax, VAT and GST with tax reports",
  "58 mm and 80 mm Bluetooth thermal receipt printing",
  "PDF receipts by email and WhatsApp",
  "Customer credit and pay-later tracking",
  "Sales, profit and end-of-day Z reports",
  "Barcode label and price tag printing",
  "Works offline with encrypted backups",
];

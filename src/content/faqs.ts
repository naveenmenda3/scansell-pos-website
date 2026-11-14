import type { FaqItem } from "./types";

/** Questions shown on the home page (the first six) and on /faq (all). */
export const generalFaqs: FaqItem[] = [
  {
    q: "Is ScanSell POS really free?",
    a: "Yes. Every feature in ScanSell POS is free to use: there is no subscription, no in-app purchase and no ads. Download it from Google Play and start selling.",
  },
  {
    q: "Does ScanSell POS work without internet?",
    a: "Yes. ScanSell POS is an offline POS app. Selling, scanning, stock, receipts, printing and reports all work with no internet connection. You only need a connection for the optional Google sign-in and for importing products from a Google Sheet.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. Open the app, enter your shop name and country, and start selling. Signing in with a Google account is optional.",
  },
  {
    q: "Which devices does ScanSell POS run on?",
    a: "ScanSell POS is an Android app. It runs on Android phones and tablets and is available on Google Play.",
  },
  {
    q: "Can I scan barcodes with my phone camera?",
    a: "Yes. The camera scans barcodes and QR codes, with a continuous mode for scanning many items in a row. You can also connect a Bluetooth or USB barcode scanner.",
  },
  {
    q: "Which receipt printers work with ScanSell POS?",
    a: "ScanSell POS prints to 58 mm and 80 mm Bluetooth thermal receipt printers that support ESC/POS, which most do. Pair the printer in your phone's Bluetooth settings, then choose it in ScanSell and print a test page. You can also share any receipt as a PDF.",
  },
  {
    q: "Does it handle sales tax, VAT and GST?",
    a: "Yes. Set tax-inclusive or tax-exclusive prices, several tax rates and tax groups. India GST shows CGST, SGST and IGST, and receipts can carry your VAT number, GSTIN or other business ID. A tax summary report helps at filing time; check the rules for your business with your accountant.",
  },
  {
    q: "Can ScanSell POS take card payments?",
    a: "ScanSell records how each sale was paid (cash, card, bank transfer, store credit, UPI and more) but it does not process cards itself. Take the card payment on your own card terminal and record it as a card payment in ScanSell.",
  },
  {
    q: "Where is my data stored? Is it safe?",
    a: "Your products, sales and customers are stored on your device, not on our servers. You can lock the app with a PIN or fingerprint and create encrypted backup files that you keep, for example on Google Drive, to restore on a new phone.",
  },
  {
    q: "Can I import my existing product list?",
    a: "Yes. Import products from a CSV file (a sample file is included and you see a preview before anything is saved) or from a shared Google Sheet link.",
  },
  {
    q: "Which languages and countries are supported?",
    a: "The app is available in English, German, French, Hindi, Telugu, Kannada and Tamil. Country set-up covers currency, tax, payment methods and paper size for the US, UK, Ireland, Canada, Australia, New Zealand, Germany, France and India.",
  },
  {
    q: "Can I use ScanSell on several phones at once?",
    a: "Each device keeps its own data today; syncing several phones or tills is not available yet. You can move your data to a new phone with an encrypted backup file.",
  },
  {
    q: "Is ScanSell a certified fiscal cash register in Germany or France?",
    a: "No. ScanSell is not a TSE-certified (Germany) or NF525-certified (France) cash register. If your business is required to use a certified system, check with your tax adviser before using ScanSell.",
  },
];

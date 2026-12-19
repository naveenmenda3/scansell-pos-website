import type { LandingPage } from "./types";

export const solutionsB: LandingPage[] = [
  // ---------------------------------------------------------------------------
  // 1. EPOS till system (UK)
  // ---------------------------------------------------------------------------
  {
    slug: "epos-till-system",
    title: "EPOS System & Till App for Small Shops",
    description:
      "Free EPOS system and till app for small UK shops and market stalls. VAT receipts, stock control, barcode scanning and Bluetooth printing, even offline.",
    keywords: [
      "epos system",
      "till app",
      "epos till for small shop",
      "till system",
      "epos app",
      "free epos",
      "vat receipts",
      "stock control app",
    ],
    eyebrow: "EPOS till app",
    h1: "A free EPOS system and till app for small shops",
    intro:
      "ScanSell turns an Android phone or tablet into an EPOS till: scan barcodes, take payment, print VAT receipts and keep your stock control up to date. Free to start, no contract and no internet needed at the counter.",
    highlights: [
      {
        title: "VAT built in",
        text: "Price VAT-inclusive, as most UK shops do. Set up the rates you charge, such as standard, reduced and zero-rated, and your VAT number prints on every receipt.",
      },
      {
        title: "Scan and sell",
        text: "Scan barcodes with the phone camera, or plug in a Bluetooth or USB barcode scanner for a busy counter. Quick Sale covers items with no barcode.",
      },
      {
        title: "Stock control",
        text: "Stock drops as you sell. Low-stock alerts, stocktakes and a restock list grouped by supplier keep the shelves full.",
      },
      {
        title: "Cashing up made simple",
        text: "End-of-day closing with a cash count, pay-ins and pay-outs, and a numbered Z report you can export as a PDF.",
      },
      {
        title: "£0 a month",
        text: "Selling, stock and receipts are free with no time limit and no adverts. An optional Pro plan adds reports, backups, imports and labels.",
      },
    ],
    sections: [
      {
        heading: "What an EPOS till does, and what ScanSell covers",
        body: [
          "An EPOS system (electronic point of sale) replaces the old cash register with software that records each sale, works out VAT and change, and updates your stock as you sell. For a small shop, café or market stall, the till app is the part you touch all day, so it has to be quick: scan, take payment, hand over a receipt, next customer.",
          "ScanSell is that till, running on the Android phone or tablet you already own. Each sale records the items, any discount, the VAT and the payment method, and stock levels fall as you sell. Card payments still go through your own card terminal: ScanSell records that the customer paid by card, but it does not take the payment itself.",
          "The free plan has no time limit, so you can try the EPOS app on a quiet afternoon at no cost.",
        ],
      },
      {
        heading: "An EPOS app with VAT receipts, £ pricing and A4 paper",
        body: [
          "Choose the United Kingdom during set-up and ScanSell uses pounds, UK date formats and A4 paper for PDFs and label sheets. Add your shop name, address and VAT registration number once, and they appear on every receipt.",
          "Mixed baskets are normal in UK retail, with standard-rated and zero-rated goods sold side by side. Put products into tax groups once and the till system applies the right VAT rate to each line, whether your prices include VAT or not. At the end of the month the tax summary report shows how much VAT you collected, ready for your bookkeeper. Rates change from time to time, so check them against HMRC guidance or with your accountant.",
        ],
        bullets: [
          "Cash, card, bank transfer, store credit and split payments",
          "Item and order discounts, with change worked out for you",
          "Refunds and voids saved as separate records, so the history stays complete",
        ],
      },
      {
        heading: "Stock control for a small shop or market stall",
        body: [
          "A till system is only half the job if you still count stock on paper. ScanSell keeps a live stock level for every product, warns you when an item runs low and builds a restock list grouped by supplier, so ordering takes minutes instead of a walk round the shelves with a clipboard.",
          "When a delivery arrives, scan it in as a receive-stock document. When the numbers drift, run a stocktake or make an adjustment with a reason, and every movement stays in the stock history.",
          "The whole EPOS till for small shops works offline, which matters at a car boot sale, a farmers' market or a shop with no signal in the back room. Your data stays on the device, and an encrypted backup file lets you move it to a new phone.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell from Google Play",
        text: "Download the app on your Android phone or tablet. There is no account to create before you start.",
      },
      {
        title: "Choose United Kingdom",
        text: "Set-up applies pounds, VAT and A4 paper. Add your shop name, address and VAT number.",
      },
      {
        title: "Add your products",
        text: "Scan barcodes one by one, or import a CSV file of your range and check the preview before anything is saved.",
      },
      {
        title: "Connect a printer and start selling",
        text: "Pair a 58 mm or 80 mm Bluetooth receipt printer, or share receipts as PDFs, and ring up your first sale.",
      },
    ],
    faqs: [
      {
        q: "Is ScanSell really a free EPOS system?",
        a: "Yes, to start. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no adverts. An optional ScanSell Pro plan, bought in the app as a monthly or yearly subscription or a one-time Lifetime purchase, adds full reports, end-of-day closing, product imports, exports, encrypted backups, barcode labels and receipt branding.",
      },
      {
        q: "Can the till app take card payments?",
        a: "No. ScanSell records card as the payment method, but the payment itself goes through your own card terminal or card reader. Keep the card provider you already use.",
      },
      {
        q: "Does it handle VAT-inclusive prices?",
        a: "Yes. You can price VAT-inclusive or VAT-exclusive, set several VAT rates and tax groups, and show your VAT number on every receipt. The tax summary report totals the VAT you collected.",
      },
      {
        q: "Can I use it on a market stall with no signal?",
        a: "Yes. Selling, printing over Bluetooth, stock and reports all work offline. Internet is only needed for the optional Google sign-in and for Google Sheets import.",
      },
      {
        q: "Can I run several tills that share stock?",
        a: "Not at the moment. Each phone or tablet keeps its own data, so ScanSell suits a shop or stall with one till. Syncing several devices is not available.",
      },
    ],
    related: [
      "/inventory-management-app",
      "/receipt-printer-app",
      "/industries/market-stall-pos",
      "/guides/set-up-a-till-for-a-market-stall",
      "/cash-register-app",
      "/barcode-scanner-pos",
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Offline POS
  // ---------------------------------------------------------------------------
  {
    slug: "offline-pos",
    title: "Offline POS App – Sell Without Internet",
    description:
      "Offline POS app for Android that keeps selling without internet. Scan barcodes, print receipts, track stock and run reports with no Wi-Fi or signal.",
    keywords: [
      "offline pos",
      "pos without internet",
      "offline billing app",
      "pos that works without wifi",
      "offline cash register",
      "offline pos android",
    ],
    eyebrow: "Offline POS",
    h1: "Offline POS app that keeps selling without internet",
    intro:
      "ScanSell is an offline POS for Android. Scanning, checkout, receipts, stock and reports all run on the device, so a dropped Wi-Fi connection or a dead mobile signal never stops a sale.",
    highlights: [
      {
        title: "No internet at the counter",
        text: "Every sale, refund and stock change is saved on the device the moment you complete it. Nothing has to upload before you serve the next customer.",
      },
      {
        title: "Offline billing with receipts",
        text: "Print on a Bluetooth thermal printer with no network at all, or share a PDF receipt by email or WhatsApp once you are back in signal.",
      },
      {
        title: "Reports on the device",
        text: "Daily totals, best sellers, profit and Z reports are worked out on the phone, so you can cash up in a field.",
      },
      {
        title: "Encrypted backups you keep",
        text: "Save AES-256 encrypted backup files wherever you like, and restore them on a new phone.",
      },
      {
        title: "No sign-up needed",
        text: "Install and start selling. A Google sign-in is optional and is the only part of the app that needs to go online.",
      },
    ],
    sections: [
      {
        heading: "Why an offline POS beats a cloud-only till",
        body: [
          "Many POS systems save each sale to a server. When the connection drops, they slow down, switch to a limited mode or stop altogether. That is a real problem in basements, rural shops, festival fields, food trucks and market halls.",
          "ScanSell was built offline first. Your product list, prices, tax rates, customer accounts and sales history live in a database on your Android device. A sale is complete the moment you tap pay, whether the phone shows full signal, one bar or none. How fast the till runs depends on the phone, not on the network.",
          "Internet is used for only two optional things: signing in with a Google account, and importing products from a shared Google Sheet. Skip both and this POS without internet never needs a connection.",
        ],
      },
      {
        heading: "What works when there is no Wi-Fi",
        body: [
          "Everything you need to run a till from day to day works offline. Bluetooth printers and barcode scanners connect directly to the phone, so they keep working with no network.",
          "Sharing a PDF receipt by email or a messaging app needs a connection only at the moment it is sent. The sale itself is already saved on the device.",
        ],
        bullets: [
          "Camera barcode and QR scanning, plus Bluetooth or USB barcode scanners",
          "Checkout with discounts, tips, split payments and automatic change",
          "Printing on 58 mm and 80 mm Bluetooth thermal receipt printers",
          "Stock levels, low-stock alerts, receiving stock and stocktakes",
          "Customer accounts, store credit and pay-later sales",
          "Daily, weekly and monthly reports and end-of-day Z reports",
          "CSV import and export from files on the device",
        ],
      },
      {
        heading: "An offline billing app still needs a backup plan",
        body: [
          "Keeping data on the device has a trade-off you should know about: if the phone is lost or broken and you have no backup, your records go with it. ScanSell does not upload your sales to a cloud. Instead, it creates encrypted backup files that you keep, protected with AES-256 encryption.",
          "Save a backup at the end of each trading day and store it somewhere other than the phone, for example in Google Drive through the phone's file picker, or on a computer. To move to a new phone, install ScanSell, restore the file and carry on. Turn on the optional PIN or fingerprint lock if other people can pick up the device.",
          "Each device keeps its own data, so this offline POS suits one till per shop or stall. It does not sync several phones together.",
        ],
      },
    ],
    steps: [
      {
        title: "Install while you have a connection",
        text: "Download ScanSell from Google Play on Wi-Fi or mobile data. After that, selling needs no internet.",
      },
      {
        title: "Set up your shop",
        text: "Pick your country, currency and tax, then add products by scanning barcodes or importing a CSV file.",
      },
      {
        title: "Test a sale with no network",
        text: "Turn off Wi-Fi and mobile data, pair your printer and ring up a test sale, so you know it works before a busy day.",
      },
      {
        title: "Back up at closing time",
        text: "Save an encrypted backup file and keep a copy off the phone.",
      },
    ],
    faqs: [
      {
        q: "Does ScanSell work completely offline?",
        a: "Yes. Selling, printing, stock, customers and reports all run on the device. Only the optional Google sign-in and Google Sheets import need internet.",
      },
      {
        q: "What happens to my sales if there is no signal all day?",
        a: "Nothing changes. Each sale is saved on the device straight away, and your reports and stock levels stay up to date without a connection.",
      },
      {
        q: "Is offline billing safe if I lose my phone?",
        a: "Only if you have a backup. ScanSell keeps no copy in a cloud, so save an encrypted backup file regularly and store it away from the phone. An optional PIN or fingerprint lock protects the app on the device.",
      },
      {
        q: "Can I print receipts without internet?",
        a: "Yes. Bluetooth receipt printers connect directly to the phone, so printing works with Wi-Fi and mobile data turned off.",
      },
      {
        q: "Can two phones share the same offline data?",
        a: "No. Each phone or tablet keeps its own data. You can move everything to a new device with a backup file, but two devices do not sync with each other.",
      },
      {
        q: "Do I need to create an account?",
        a: "No. You can use the app without signing up. Google sign-in is optional.",
      },
    ],
    related: [
      "/pos-app-for-android",
      "/receipt-printer-app",
      "/industries/food-truck-pos",
      "/industries/market-stall-pos",
      "/billing-app",
      "/features",
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Receipt printer app
  // ---------------------------------------------------------------------------
  {
    slug: "receipt-printer-app",
    title: "Receipt Printer App for Bluetooth Printers",
    description:
      "Free receipt printer app for 58 mm and 80 mm Bluetooth thermal printers (ESC/POS). Print receipts from your phone with your logo, or share them as PDF.",
    keywords: [
      "receipt printer app",
      "bluetooth thermal printer app",
      "58mm printer app",
      "print receipts from phone",
      "80mm receipt printer",
      "esc/pos printer app",
      "thermal receipt printing android",
    ],
    eyebrow: "Receipt printing",
    h1: "Receipt printer app for Bluetooth thermal printers",
    intro:
      "Print receipts from your phone in seconds. ScanSell works with 58 mm and 80 mm Bluetooth thermal printers that use ESC/POS commands, and it can also send receipts as PDFs by email or WhatsApp.",
    highlights: [
      {
        title: "58 mm and 80 mm paper",
        text: "Choose the width that matches your printer. Small portable printers usually take 58 mm rolls; counter printers often take 80 mm.",
      },
      {
        title: "Bluetooth, no cables",
        text: "The printer connects to your Android phone or tablet over Bluetooth, so it works on a counter, a stall or in a van.",
      },
      {
        title: "Your logo and footer",
        text: "Add your shop logo, a custom footer, a payment QR and a barcode to the receipt.",
      },
      {
        title: "Tax details included",
        text: "Your business details and tax number, such as a VAT number, GSTIN or ABN, print on every receipt.",
      },
      {
        title: "Reprint any time",
        text: "Lost receipt? Open the sale and print another copy.",
      },
      {
        title: "PDF when there is no printer",
        text: "Share the receipt as a PDF by email, WhatsApp or any messaging app on the phone.",
      },
    ],
    sections: [
      {
        heading: "Which printers work with this receipt printer app",
        body: [
          "ScanSell talks to thermal receipt printers over Bluetooth using ESC/POS, the command set that most receipt printers understand. Many portable 58 mm printers and 80 mm counter printers with Bluetooth list ESC/POS in their specifications.",
          "Before you buy, check the printer's listing or manual for two things: Bluetooth, and ESC/POS support. A printer that connects only by USB cable or over a network, or that works only with its maker's own app, is not a good match. If you already own a printer, connect it and print a test sale before your first trading day.",
          "Thermal printers need no ink: heat from the print head darkens the paper. Buy thermal paper rolls in the right width for your printer and keep spare rolls close by on busy days.",
        ],
      },
      {
        heading: "Print receipts from your phone, with your details on them",
        body: [
          "Every receipt carries your business name and address, the items, discounts, tax and payment method, plus any tax number you add. You can also add your shop logo, a custom footer for your returns policy or opening hours, a payment QR and a barcode.",
          "When a customer asks for another copy, open the sale and reprint it. If the printer runs out of paper, or the customer would rather not take paper, share the receipt as a PDF by email, WhatsApp or any messaging app on the phone.",
        ],
      },
      {
        heading: "A Bluetooth thermal printer app that is part of a full POS",
        body: [
          "A standalone printing app only prints what you type into it. ScanSell prints receipts as part of the sale, so the same tap that completes checkout also records the payment, reduces stock and adds the sale to your daily report. End-of-day Z reports and sales reports can be exported as PDF or CSV.",
          "The app is free, works offline and runs on Android phones and tablets. With a 58 mm printer and the phone in your pocket, you have a complete mobile till for a market stall, a food truck or a pop-up shop.",
        ],
      },
    ],
    steps: [
      {
        title: "Check your printer",
        text: "Make sure it has Bluetooth and supports ESC/POS, and note its paper width: 58 mm or 80 mm.",
      },
      {
        title: "Install ScanSell",
        text: "Get the free app from Google Play on your Android phone or tablet.",
      },
      {
        title: "Connect the printer",
        text: "Turn on Bluetooth on the phone and the printer, then choose the printer and its paper width in ScanSell's printer settings.",
      },
      {
        title: "Ring up a sale and print",
        text: "Complete a test sale and print the receipt to check the layout, logo and footer.",
      },
    ],
    faqs: [
      {
        q: "Which receipt printers does ScanSell support?",
        a: "Bluetooth thermal receipt printers with 58 mm or 80 mm paper that use ESC/POS commands. Check the printer's specifications for Bluetooth and ESC/POS before you buy.",
      },
      {
        q: "Can I print receipts from my phone without a computer?",
        a: "Yes. The printer connects straight to your Android phone or tablet over Bluetooth. No computer or internet connection is needed.",
      },
      {
        q: "Does it work with USB or Wi-Fi receipt printers?",
        a: "ScanSell prints to receipt printers over Bluetooth. If your printer connects only by USB cable or Wi-Fi, choose a Bluetooth model, or share receipts as PDFs instead.",
      },
      {
        q: "Can I add my logo to receipts?",
        a: "Yes. You can add a logo, a custom footer, a payment QR and a barcode, along with your business details and tax number.",
      },
      {
        q: "Do thermal receipts fade?",
        a: "Thermal paper can fade over time, especially in heat or sunlight. For your own records, rely on the sales history in the app and export reports to PDF or CSV.",
      },
      {
        q: "What if I don't have a receipt printer?",
        a: "You can still give receipts. Share each one as a PDF by email, WhatsApp or another messaging app.",
      },
    ],
    related: [
      "/guides/print-receipts-from-android-bluetooth-printer",
      "/offline-pos",
      "/epos-till-system",
      "/billing-app",
      "/industries/food-truck-pos",
      "/barcode-label-maker",
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. POS app for Android
  // ---------------------------------------------------------------------------
  {
    slug: "pos-app-for-android",
    title: "POS App for Android Phones and Tablets",
    description:
      "Free POS app for Android phones and tablets. Scan barcodes with the camera, take payments, print receipts and track stock. Works offline, no sign-up.",
    keywords: [
      "pos app for android",
      "android pos",
      "point of sale app for android phone",
      "android tablet pos",
      "free android pos app",
      "pos app android tablet",
    ],
    eyebrow: "Android POS",
    h1: "Free POS app for Android phones and tablets",
    intro:
      "ScanSell turns the Android device you already own into a point of sale. The camera scans barcodes, Bluetooth connects your printer and scanner, and your sales, stock and reports stay on the device.",
    highlights: [
      {
        title: "Phone or tablet",
        text: "Use a phone for a stall or van, or a tablet on the counter for a bigger screen with product photos and category colours.",
      },
      {
        title: "The camera is the scanner",
        text: "Scan barcodes and QR codes with the camera, including continuous scanning for a queue of items.",
      },
      {
        title: "Add hardware when you need it",
        text: "Connect a Bluetooth or USB barcode scanner and a 58 mm or 80 mm Bluetooth receipt printer.",
      },
      {
        title: "Seven languages",
        text: "English, Deutsch, Français, हिन्दी, తెలుగు, ಕನ್ನಡ and தமிழ்.",
      },
      {
        title: "PIN or fingerprint lock",
        text: "An optional app lock keeps sales and reports private on a shared device.",
      },
      {
        title: "Free on Google Play",
        text: "Free to start with no ads; Pro is optional.",
      },
    ],
    sections: [
      {
        heading: "Why choose an Android POS instead of a dedicated terminal",
        body: [
          "A traditional POS terminal is a single-purpose box, often tied to a contract. An Android POS app does the same job on hardware you can buy almost anywhere and replace quickly. If a phone breaks on a Saturday, restore your backup onto another Android device and keep trading.",
          "Android also gives you choice. A mid-range phone in a belt case works for a food truck or a market pitch. A tablet on a stand makes a tidy counter till with room for product photos. Both run the same ScanSell app with the same features.",
          "ScanSell itself is free, so the only costs are the device and any accessories you decide to add.",
        ],
      },
      {
        heading: "What this point of sale app for Android phones does",
        body: [
          "ScanSell is a full point of sale app, not a calculator that prints a receipt. At checkout you scan or search for products, apply discounts, take cash, card, bank transfer, store credit or split payments, and the app works out the change. Card payments run on your own card terminal; ScanSell records them.",
          "Set-up adapts to your country: currency, tax system, payment methods, paper size and date format for the US, UK, Ireland, Canada, Australia, New Zealand, Germany, France and India. ScanSell is not a certified fiscal cash register, so in Germany and France check whether your business needs one.",
        ],
        bullets: [
          "Products with photos, variants, several barcodes and units such as kg or litres",
          "Live stock, low-stock alerts, stocktakes and a restock list by supplier",
          "Customer accounts with store credit and pay-later sales",
          "Sales tax, VAT or GST, with tax-inclusive or tax-exclusive prices",
          "Daily reports, profit, best sellers and Z reports, exported to CSV or PDF",
        ],
      },
      {
        heading: "Android tablet POS and phone set-ups that work",
        body: [
          "There is no single right set-up. These combinations cover most small businesses, and you can start with the phone alone and add accessories later.",
          "Because ScanSell runs offline, none of these set-ups depend on shop Wi-Fi. Each device keeps its own data, so plan for one till per device: ScanSell does not sync several devices together.",
        ],
        bullets: [
          "Phone only: camera scanning and PDF receipts by WhatsApp or email, good for pop-ups and home businesses",
          "Phone and a 58 mm Bluetooth printer: a pocket-sized till for markets, food trucks and deliveries",
          "Android tablet POS with a barcode scanner and an 80 mm printer: a fixed counter till for a shop or café",
        ],
      },
    ],
    steps: [
      {
        title: "Open Google Play",
        text: "On your Android phone or tablet, install ScanSell POS. No sign-up is needed.",
      },
      {
        title: "Pick your country and language",
        text: "Currency, tax and payment methods are set for you, and you can change them later.",
      },
      {
        title: "Add products",
        text: "Scan barcodes, type products in, or import them from a CSV file or a shared Google Sheet.",
      },
      {
        title: "Pair accessories if you want them",
        text: "Connect a Bluetooth receipt printer or a barcode scanner, then ring up your first sale.",
      },
    ],
    faqs: [
      {
        q: "Which Android devices can run ScanSell?",
        a: "Android phones and tablets that can install apps from Google Play. A rear camera helps with barcode scanning, and Bluetooth is needed for wireless printers. Check the Google Play listing for the minimum Android version.",
      },
      {
        q: "Does an Android POS need the internet?",
        a: "Not with ScanSell. Selling, printing, stock and reports work offline. Internet is only used for the optional Google sign-in and for Google Sheets import.",
      },
      {
        q: "Can I use a USB barcode scanner with an Android tablet?",
        a: "Yes. ScanSell works with USB and Bluetooth barcode scanners in keyboard (HID) mode. A USB scanner may need a USB-C or OTG adapter to plug into the tablet.",
      },
      {
        q: "Is this POS app for Android really free?",
        a: "Yes, to start. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no ads. An optional ScanSell Pro plan, bought in the app as a monthly or yearly subscription or a one-time Lifetime purchase, adds full reports, end-of-day closing, product imports, exports, encrypted backups, barcode labels and receipt branding.",
      },
      {
        q: "Can I move my data to a new Android phone?",
        a: "Yes. Save an encrypted backup file, copy it to the new device, install ScanSell and restore it.",
      },
    ],
    related: [
      "/offline-pos",
      "/barcode-scanner-pos",
      "/receipt-printer-app",
      "/pos-system-for-small-business",
      "/download",
      "/features",
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. Barcode label maker
  // ---------------------------------------------------------------------------
  {
    slug: "barcode-label-maker",
    title: "Barcode Label Maker & Price Tag Printing",
    description:
      "Free barcode label maker for small shops. Print barcode labels, QR labels and shelf price tags on A4 or Letter sticker sheets or label rolls, as a PDF.",
    keywords: [
      "barcode label maker",
      "price tag printing",
      "barcode generator for products",
      "shelf labels",
      "price tag maker",
      "barcode sticker printing",
      "qr code labels",
    ],
    eyebrow: "Labels and price tags",
    h1: "Barcode label maker and price tag printing for shops",
    intro:
      "Create barcode labels, QR labels and shelf price tags from your ScanSell product list, then print them from a PDF on A4 or Letter sticker sheets or on label rolls.",
    highlights: [
      {
        title: "Barcode labels",
        text: "Print a product's barcode on a sticker so items you pack or make yourself scan at the till like any branded product.",
      },
      {
        title: "Shelf price tags",
        text: "Make tags from the prices already in your product list, so the shelf and the till always agree.",
      },
      {
        title: "QR labels",
        text: "Print QR code labels as well as standard barcodes. The phone camera scans both.",
      },
      {
        title: "Batch printing",
        text: "Pick several products and fill a whole sheet at once instead of printing one label at a time.",
      },
      {
        title: "A4, Letter or rolls",
        text: "Labels come out as a PDF sized for A4 or US Letter sticker sheets, or for label rolls.",
      },
    ],
    sections: [
      {
        heading: "A barcode label maker built into your POS",
        body: [
          "Many small shops sell things that never came with a barcode: homemade cakes, loose sweets, handmade jewellery, second-hand books and goods repacked from bulk. Without a barcode, each sale means searching a list or typing a price, which is slow and easy to get wrong.",
          "ScanSell fixes that with labels made from the products you already sell. Give a product a barcode value, such as its SKU or another code you choose, and the barcode label maker turns it into a printable barcode. From then on the item scans at the till like any branded product. A product can hold several barcodes, so a manufacturer's code and your own label can both ring up the same item.",
          "Because labels come from your product list, a price change in ScanSell is ready for the next print run, and the shelf tag matches what the till charges.",
        ],
      },
      {
        heading: "Price tag printing on A4, Letter or label rolls",
        body: [
          "ScanSell creates labels as a PDF sized for the paper you use: A4 or US Letter sticker sheets, or label rolls. Print the PDF from the phone, or send it to a computer that is connected to your printer. Ordinary office printers handle sticker sheets well, so you may not need a dedicated label printer.",
          "Batch printing lets you choose several products and fill a sheet in one go, which makes price tag printing for a new display or a price rise a single job rather than an afternoon's work.",
        ],
        bullets: [
          "Barcode labels for items you price and pack yourself",
          "QR code labels",
          "Shelf price tags for shelves, baskets and display stands",
          "Batch printing to fill a whole sheet",
        ],
      },
      {
        heading: "From shelf label to checkout in one app",
        body: [
          "Labels are only useful if the till reads them. In ScanSell the phone camera scans barcodes and QR codes, with continuous scanning for busy queues, and Bluetooth or USB barcode scanners work too. Scan a label and the product, price and tax are added to the sale, and stock goes down when the sale is complete.",
          "Barcode labels and shelf tags are part of ScanSell Pro, with no charge per label. That makes it practical to label everything in a small shop, then use stocktakes and low-stock alerts to keep the counts right.",
        ],
      },
    ],
    steps: [
      {
        title: "Add or import your products",
        text: "Scan barcodes, type products in, or import a CSV file or a shared Google Sheet.",
      },
      {
        title: "Give unlabelled items a code",
        text: "Enter a barcode value for products that have none, such as your SKU or a code you choose.",
      },
      {
        title: "Choose the label and the paper",
        text: "Pick barcode labels, QR labels or shelf price tags, and A4, Letter or a label roll.",
      },
      {
        title: "Print and stick",
        text: "Print the PDF, label your stock and scan the labels at the till.",
      },
    ],
    faqs: [
      {
        q: "Can ScanSell make barcodes for products that don't have one?",
        a: "Yes. Enter a code for the product, for example your SKU, and ScanSell prints it as a barcode label that you can scan at the till. Codes you make yourself are for use in your own shop; products you supply to other retailers usually need registered barcodes.",
      },
      {
        q: "Do I need a special label printer?",
        a: "No. Labels come out as a PDF, so you can print sticker sheets on an ordinary office printer. PDFs sized for label rolls are available too.",
      },
      {
        q: "Which paper sizes are supported?",
        a: "A4 and US Letter sticker sheets, and label rolls.",
      },
      {
        q: "Can I print shelf price tags in bulk?",
        a: "Yes. Batch printing lets you pick several products and print their price tags on one sheet.",
      },
      {
        q: "Is the barcode label maker free?",
        a: "Yes, with ScanSell Pro. There is no charge per label.",
      },
    ],
    related: [
      "/barcode-scanner-pos",
      "/inventory-management-app",
      "/industries/bakery-pos",
      "/industries/grocery-store-pos",
      "/industries/boutique-pos",
      "/features",
    ],
  },
];

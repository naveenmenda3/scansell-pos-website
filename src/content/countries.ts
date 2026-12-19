import type { LandingPage } from "./types";

export const countries: LandingPage[] = [
  // ---------------------------------------------------------------------------
  // 1. United States
  // ---------------------------------------------------------------------------
  {
    slug: "usa",
    title: "Free POS App for Small Business in the USA",
    description:
      "Free POS app for US small businesses: sales tax at your local rate, dollar pricing, barcode scanning, Bluetooth receipts and stock, working offline.",
    keywords: [
      "free pos app usa",
      "free pos for small business usa",
      "pos app for android us",
      "sales tax pos app",
      "free cash register app",
      "farmers market pos",
      "food truck pos",
      "flea market pos",
    ],
    eyebrow: "POS app for the USA",
    h1: "A free POS app for small businesses in the USA",
    intro:
      "ScanSell POS turns an Android phone or tablet into a cash register set up for US shops: dollars, sales tax at your local rate, Letter paper and US date formats. Free to start, no sign-up needed and no internet needed at the counter.",
    highlights: [
      {
        title: "US country profile",
        text: "Choose United States during set-up and ScanSell uses dollars, sales tax, US date formats and Letter-size paper for PDFs and label sheets.",
      },
      {
        title: "Your local sales tax rate",
        text: "There is no federal sales tax in the US. Enter the rate for your state, county and city once, and add extra rates or tax groups for items that are taxed differently.",
      },
      {
        title: "Tax added at checkout",
        text: "US shelf prices usually exclude tax, so ScanSell can add sales tax on top at checkout, with the tax shown as its own line on the receipt.",
      },
      {
        title: "Works with no signal",
        text: "Selling, stock, receipts and reports work offline, which helps at a fairground, a flea market or the back of a food truck lot.",
      },
      {
        title: "Scan, sell, print",
        text: "Scan with the phone camera or a Bluetooth or USB scanner, and print receipts on a 58 mm or 80 mm Bluetooth thermal printer.",
      },
    ],
    sections: [
      {
        heading: "A POS app set up for US sales tax",
        body: [
          "Sales tax in the United States is different from VAT or GST in most other countries. There is no federal sales tax. Rates are set by each state, and many counties and cities add their own on top, so two shops a few miles apart can charge different rates. Some states have no statewide sales tax at all, and some goods, such as certain groceries or clothing, are taxed at a lower rate or not at all depending on where you sell.",
          "ScanSell lets you set up the rate that applies to your location and apply it to your products. If you sell items that are taxed differently, create more than one rate and use tax groups, so a basket of taxed and untaxed items comes out right. The tax summary report shows how much tax you collected over a period, which is the figure you need when it is time to file. Rates and rules change and vary by place, so check the current rate and what is taxable with your accountant or your state's tax office.",
          "Tax-exclusive pricing is the norm in the US: the price on the shelf or the chalkboard is before tax. ScanSell supports that, adding the tax at checkout, and it also supports tax-inclusive prices if you prefer to quote a single all-in price, as many market and event sellers do.",
        ],
        bullets: [
          "Several tax rates and tax groups for mixed baskets",
          "Tax-exclusive or tax-inclusive pricing",
          "Your business name, address and tax or seller's permit number on every receipt",
          "Tax summary report for filing",
        ],
      },
      {
        heading: "Farmers markets, flea markets and food trucks",
        body: [
          "A lot of US small business happens outside a shop: a farmers market on Saturday, a flea market on Sunday, a food truck at lunch, a booth at a county fair or a craft show. The needs are the same. You need to ring up a sale in seconds, with a line of customers waiting, and you may not have any reliable internet.",
          "ScanSell works fully offline, so a weak signal in a field or a parking lot does not stop sales. Use Quick Sale for items with no barcode, such as a bunch of kale or a handmade candle, add quick-add buttons for your best sellers, and put a sale on hold when a customer goes to get their wallet. Tips can be added at checkout, which suits food trucks and coffee carts. For more on setting up a stall, see the guide linked below.",
          "For card payments, keep the card reader or terminal you already use and tap or swipe on that. Customers in the US pay by card, tap-to-pay on a phone, or cash. ScanSell records the payment method you choose, such as cash, card or bank transfer, so your daily totals match what you took. It does not process card payments itself, and it cannot confirm that a transfer arrived, so the cashier checks that.",
        ],
      },
      {
        heading: "Stock, receipts and daily totals",
        body: [
          "ScanSell keeps a live stock count for every product, with photos, SKUs, categories, several barcodes per item and units such as each, pound or ounce. Stock falls as you sell, low-stock alerts warn you before you run out, and a restock list grouped by supplier makes reordering quick. Receive a delivery as one document, and run a stocktake when the numbers drift.",
          "Receipts print on Bluetooth thermal printers or go to the customer as a PDF by email, text or any messaging app. Refunds and voids are saved as new records, so your history is never rewritten. The free plan has no time limit and no ads. An optional ScanSell Pro plan, bought in the app, adds full reports, end-of-day closing with Z reports, product import, barcode labels, encrypted backups and more.",
          "Data stays on your phone, with no web dashboard, and ScanSell does not sync several devices. It is built for a business with one register. An optional app lock with a PIN or fingerprint keeps the till private.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell from Google Play",
        text: "Download the app on an Android phone or tablet. You can start without creating an account.",
      },
      {
        title: "Choose United States",
        text: "Set-up applies dollars, sales tax and Letter paper. Add your business name and address, plus your tax or permit number if you want it on receipts.",
      },
      {
        title: "Enter your local sales tax rate",
        text: "Add the combined rate for your location, and extra rates for any items taxed differently.",
      },
      {
        title: "Add products and sell",
        text: "Scan barcodes, add items by hand or import a CSV, then pair a Bluetooth printer if you want paper receipts and ring up your first sale.",
      },
    ],
    faqs: [
      {
        q: "Is there a free POS app for small businesses in the USA?",
        a: "ScanSell POS is free to start on Android. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no ads, within free limits such as 100 products. An optional ScanSell Pro plan, bought in the app, adds full reports, end-of-day closing, imports, exports, encrypted backups and barcode labels.",
      },
      {
        q: "How does ScanSell handle sales tax in different states?",
        a: "You set the rate yourself. Sales tax differs by state, county and city, and ScanSell does not look rates up for you. Enter the rate for where you sell, add more rates or tax groups for items taxed differently, and check what applies with your accountant or tax office, because rates change.",
      },
      {
        q: "Can ScanSell take credit card payments?",
        a: "No. ScanSell records card as the payment method, but the payment itself goes through your own card terminal or reader. Keep the card provider you already use.",
      },
      {
        q: "Does it work at a farmers market with no internet?",
        a: "Yes. Selling, stock, receipts, Bluetooth printing and reports all work offline. Internet is only needed for the optional Google sign-in and for Google Sheets import.",
      },
      {
        q: "Is there an iPhone version?",
        a: "Not at the moment. ScanSell is an Android app, on Google Play.",
      },
    ],
    related: [
      "/free-pos-app",
      "/free-pos-for-small-business",
      "/cash-register-app",
      "/industries/farmers-market-pos",
      "/industries/food-truck-pos",
      "/guides/set-up-a-till-for-a-market-stall",
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Canada
  // ---------------------------------------------------------------------------
  {
    slug: "canada",
    title: "Free POS App for Small Business in Canada",
    description:
      "Free POS app for Canadian small businesses: GST, HST and provincial tax, Interac and card sales recorded, barcode scanning and offline use on Android.",
    keywords: [
      "free pos for small business canada",
      "free pos app canada",
      "gst hst pos app",
      "pos app for craft fairs",
      "christmas market pos",
      "pos for android canada",
      "cash register app canada",
    ],
    eyebrow: "POS app for Canada",
    h1: "A free POS app for small businesses in Canada",
    intro:
      "ScanSell POS turns an Android phone or tablet into a cash register set up for Canadian shops: Canadian dollars, GST with HST or provincial tax, Letter paper and receipts that show your tax number. Free to start, and it works without internet.",
    highlights: [
      {
        title: "Canada country profile",
        text: "Choose Canada during set-up and ScanSell uses Canadian dollars, GST-style tax settings, Letter-size paper and Canadian date formats.",
      },
      {
        title: "GST, HST, PST and QST",
        text: "Canada has a 5% federal GST, and each province adds HST or its own sales tax. Set up the rates for your province and group products by how they are taxed.",
      },
      {
        title: "Interac and card sales recorded",
        text: "Take payment on your own Interac or card terminal, then record the method in ScanSell so your daily totals match.",
      },
      {
        title: "Fair, market and pop-up ready",
        text: "Offline selling, quick-add buttons and Bluetooth receipt printing suit craft fairs, Christmas markets and pop-up booths.",
      },
      {
        title: "English and Français",
        text: "The app interface is available in English and Français, so staff and helpers can work in the language they prefer.",
      },
    ],
    sections: [
      {
        heading: "GST, HST and provincial sales tax, set up your way",
        body: [
          "Sales tax in Canada has layers. The federal GST is 5%. Some provinces, such as Ontario, combine it with provincial tax into a single HST (13% in Ontario). Others charge GST and a separate provincial sales tax, such as the PST in British Columbia, Saskatchewan and Manitoba. Quebec has its own QST (9.975%), charged alongside GST. Some everyday items, such as basic groceries, are zero-rated, which is different from being exempt.",
          "ScanSell does not guess your rate. You set up the rates that apply where you sell, then use tax groups so products are taxed the right way, for example a taxable item, a zero-rated grocery item and an item with GST only. Tax-exclusive prices are the usual way to quote in Canada, with tax added at checkout, and tax-inclusive pricing is also supported. The tax summary report totals the tax you collected, which helps when it is time to file. Rates and rules change, and they differ by province, so check with your accountant or the Canada Revenue Agency.",
          "Your business name, address and tax registration number print on every receipt. Registered businesses are expected to show their number on receipts, so enter it once in your business details.",
        ],
        bullets: [
          "Several rates and tax groups for mixed baskets",
          "Tax-exclusive or tax-inclusive pricing",
          "Tax number on every receipt",
          "Tax summary report for each period",
        ],
      },
      {
        heading: "Craft fairs, Christmas markets and small shops",
        body: [
          "Canadian small business is seasonal and local: a craft fair in the fall, a Christmas market in a church hall or town square, a farmers market through summer, a corner shop open all year. Many of these places have patchy Wi-Fi and cold hands, so a till that works offline and rings a sale in a few taps matters.",
          "ScanSell works fully offline. Scan a barcode with the phone camera, use Quick Sale for handmade items with no barcode, or build quick-add buttons for your top ten products. Put a sale on hold while a customer decides, add a discount at the item or order level, and let the app work out change for cash sales. After the event, a report shows your best sellers and daily takings. Full reports over any period are part of the optional ScanSell Pro plan.",
          "Canadians pay by debit with Interac, by tap on a credit card or phone, or by cash. Run those on your own terminal, as ScanSell does not process payments. Choose card or bank transfer in ScanSell to record how each customer paid. If you accept e-Transfer, record it as a bank transfer, and check your bank to see the money arrived, since ScanSell cannot verify it.",
        ],
      },
      {
        heading: "Stock, receipts and a backup you control",
        body: [
          "Each product can have a photo, SKU, several barcodes, a unit and a category, with variants such as size and colour in ScanSell Pro. Stock falls as you sell, low-stock alerts show what to reorder, and a restock list groups items by supplier. Receive deliveries as one document and use stocktake to correct counts.",
          "Print receipts on a 58 mm or 80 mm Bluetooth thermal printer, or send a PDF by email or any messaging app. Refunds and voids are saved as new records. The free plan has no time limit and no ads. Data stays on your phone, and ScanSell Pro lets you create encrypted backup files that you keep, for example in Google Drive, and restore on a new phone. Restoring a backup is always free.",
          "ScanSell is built for one device. It does not sync several tills and has no cloud dashboard, so it suits a stall, a pop-up or a small shop with a single register.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell from Google Play",
        text: "Download the app on your Android phone or tablet. No account is needed to start.",
      },
      {
        title: "Choose Canada",
        text: "Set-up applies Canadian dollars, tax settings and Letter paper. Add your business name, address and tax number.",
      },
      {
        title: "Set your tax rates",
        text: "Enter GST, HST or provincial rates for your province and assign products to the right tax group.",
      },
      {
        title: "Add products and sell",
        text: "Scan barcodes or add items by hand, connect a Bluetooth printer if you want one, and ring up your first sale.",
      },
    ],
    faqs: [
      {
        q: "Is there a free POS app for small businesses in Canada?",
        a: "ScanSell POS is free to start on Android. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no ads, within free limits such as 100 products. An optional ScanSell Pro plan, bought in the app, adds full reports, imports, exports, encrypted backups and barcode labels.",
      },
      {
        q: "Does ScanSell handle GST, HST and PST?",
        a: "Yes. You can set several tax rates and tax groups, price tax-exclusive or tax-inclusive, and print your tax number on receipts. You enter the rates yourself, so check the current rates for your province with your accountant or the Canada Revenue Agency.",
      },
      {
        q: "Can I accept Interac with ScanSell?",
        a: "ScanSell does not process Interac or card payments. Take the payment on your own terminal, then record the payment method in ScanSell.",
      },
      {
        q: "Will it work at a craft fair with poor Wi-Fi?",
        a: "Yes. Selling, stock, receipts, Bluetooth printing and reports all work offline. Internet is only needed for the optional Google sign-in and Google Sheets import.",
      },
      {
        q: "Is the app available in French?",
        a: "Yes. The interface is available in English and Français, along with Deutsch, Hindi, Telugu, Kannada and Tamil.",
      },
    ],
    related: [
      "/free-pos-app",
      "/free-pos-for-small-business",
      "/industries/market-stall-pos",
      "/industries/farmers-market-pos",
      "/industries/boutique-pos",
      "/countries/usa",
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. United Kingdom
  // ---------------------------------------------------------------------------
  {
    slug: "united-kingdom",
    title: "Free EPOS & POS App for UK Small Shops",
    description:
      "Free EPOS and POS app for UK shops and market stalls: VAT-inclusive pricing, VAT number on receipts, barcode scanning and stock control, even offline.",
    keywords: [
      "free pos app uk",
      "free epos uk",
      "epos for small business uk",
      "till app uk",
      "vat receipts app",
      "car boot sale till",
      "market stall epos",
      "corner shop epos",
    ],
    eyebrow: "EPOS app for the UK",
    h1: "A free EPOS and POS app for small shops in the UK",
    intro:
      "ScanSell turns an Android phone or tablet into an EPOS till set up for UK shops: pounds, VAT-inclusive prices, your VAT number on every receipt and A4 paper. Free to start, with no internet needed at the counter.",
    highlights: [
      {
        title: "UK country profile",
        text: "Choose United Kingdom during set-up and ScanSell uses pounds, VAT, UK date formats and A4 paper for PDFs and label sheets. The UK store listing calls it ScanSell EPOS: Till & Stock.",
      },
      {
        title: "VAT-inclusive prices",
        text: "UK shop prices include VAT. Set your rates, such as 20% standard, 5% reduced and 0% zero-rated, and put products in tax groups so each line is right.",
      },
      {
        title: "VAT number on receipts",
        text: "Enter your VAT registration number and business address once, and they print on every receipt you hand over or share.",
      },
      {
        title: "Card terminal friendly",
        text: "Take contactless and chip-and-PIN payments on your own card machine, then record card as the payment method in the till.",
      },
      {
        title: "Offline at the boot sale",
        text: "Selling, stock and printing work with no signal, so a field, market hall or cellar stockroom is fine.",
      },
    ],
    sections: [
      {
        heading: "An EPOS till with VAT done the UK way",
        body: [
          "VAT in the UK has a standard rate of 20%, a reduced rate of 5% on some goods and services, and a zero rate on things such as most food and children's clothes, with some items exempt. The standard rate has been 20% for years, but rates and what counts as zero-rated can change, so check current rules with HMRC or your accountant.",
          "Most UK customers expect the price on the label to be the price they pay, so ScanSell supports VAT-inclusive pricing and works out the VAT portion for you. Put each product into a tax group once, and a basket mixing a zero-rated sandwich, a standard-rated drink and a 5%-rated item comes out correctly. The tax summary report shows the VAT you charged over a period, ready to pass to your bookkeeper.",
          "If you are VAT registered, add your VAT number in the business details and it prints on every receipt, with your shop name and address. If you are below the registration threshold, leave it blank and sell without it.",
        ],
        bullets: [
          "Several VAT rates and tax groups",
          "VAT-inclusive or VAT-exclusive pricing",
          "VAT number, address and footer on receipts (the receipt footer and logo are in ScanSell Pro)",
          "Tax summary report for each period",
        ],
      },
      {
        heading: "Market stalls, car boot sales and corner shops",
        body: [
          "The UK has a huge number of small sellers who do not fit a big till system: a stall at the Saturday market, a pitch at a car boot sale, a church hall craft fair, a corner shop on a high street, a village shop, a van selling at events. They share the same problem. A big EPOS terminal is too much, and a cash tin and notebook loses track of stock and profit.",
          "ScanSell works on the phone you already own. Scan barcodes with the camera or plug in a Bluetooth or USB scanner, use Quick Sale for items with no barcode, and use quick-add buttons for fast sellers. Hold a sale while the customer fetches the rest of their order. Cashing up is easier with end-of-day closing: count the cash, record pay-ins and pay-outs and get a numbered Z report. Closing and Z reports are part of the optional ScanSell Pro plan.",
          "Contactless is how most UK customers pay. Keep your own card reader for that, since ScanSell records the payment method but does not take card payments. Cash, card, bank transfer, store credit and split payments are all recorded, so the evening totals match what is in the till drawer and on the card reader report.",
        ],
      },
      {
        heading: "Stock control, customers and tabs",
        body: [
          "Every product has a live stock level. It drops as you sell, warns you when it is low and feeds a restock list grouped by supplier. Receive a delivery as a single document, run a stocktake when counts drift, and every change is saved in the stock history with a reason.",
          "For regulars who run a tab, ScanSell keeps a customer ledger with store credit, repayments and a list of overdue balances. This suits the corner shop where Mrs Patel pays on Friday.",
          "Print on a 58 mm or 80 mm Bluetooth thermal printer, or share receipts as a PDF by email or WhatsApp. The free plan has no time limit and no adverts, and your data stays on the device. ScanSell does not sync several tills and has no web dashboard, so it suits a stall or shop with one till. It is not Making Tax Digital software, so keep using your usual accounting package for filing.",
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
        text: "Set-up applies pounds, VAT and A4 paper. Add your shop name, address and, if registered, your VAT number.",
      },
      {
        title: "Set up VAT rates and products",
        text: "Add your VAT rates, then scan products in or import a CSV and check the preview.",
      },
      {
        title: "Pair a printer and start selling",
        text: "Pair a Bluetooth receipt printer or share PDFs, and ring up your first sale.",
      },
    ],
    faqs: [
      {
        q: "Is there a free EPOS app for small UK shops?",
        a: "ScanSell is free to start on Android. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no adverts, within free limits such as 100 products. An optional ScanSell Pro plan, bought in the app, adds full reports, end-of-day closing, imports, exports, backups and labels.",
      },
      {
        q: "Does ScanSell work out VAT for me?",
        a: "Yes, from the rates you set. You choose VAT-inclusive or VAT-exclusive pricing, add the rates you charge and group products by rate. Rates can change, so check with HMRC or your accountant.",
      },
      {
        q: "Can it take contactless card payments?",
        a: "No. ScanSell records card as the payment method, but the payment goes through your own card machine or reader.",
      },
      {
        q: "Can I use it at a car boot sale?",
        a: "Yes. It works offline, scans with the phone camera and prints over Bluetooth, so you do not need a signal or a mains-powered till.",
      },
      {
        q: "Is it certified for Making Tax Digital?",
        a: "No. ScanSell is a till and stock app, not accounting software. It gives you sales and tax summary reports and exports that you can pass to your accounting package or bookkeeper.",
      },
    ],
    related: [
      "/epos-till-system",
      "/free-pos-app",
      "/free-pos-system",
      "/industries/convenience-store-pos",
      "/industries/market-stall-pos",
      "/countries/ireland",
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. Australia
  // ---------------------------------------------------------------------------
  {
    slug: "australia",
    title: "Free POS App for Australian Small Business",
    description:
      "Free POS app for Australian small businesses: GST-inclusive prices, ABN on receipts, barcode scanning and stock for markets and shops, working offline.",
    keywords: [
      "free pos app australia",
      "free pos for small business australia",
      "gst pos app",
      "abn receipts",
      "eftpos pos app",
      "market stall pos australia",
      "cash register app australia",
    ],
    eyebrow: "POS app for Australia",
    h1: "A free POS app for small businesses in Australia",
    intro:
      "ScanSell POS turns an Android phone or tablet into a cash register set up for Australian shops: Australian dollars, GST-inclusive prices, your ABN on receipts and A4 paper. Free to start, and it works offline.",
    highlights: [
      {
        title: "Australia country profile",
        text: "Choose Australia during set-up and ScanSell uses Australian dollars, GST, Australian date formats and A4 paper.",
      },
      {
        title: "GST-inclusive pricing",
        text: "Shop prices in Australia include GST. ScanSell works out the GST portion of each sale and shows it on the receipt.",
      },
      {
        title: "ABN on every receipt",
        text: "Add your business name, ABN and address once, and they print on every receipt you hand over or share.",
      },
      {
        title: "EFTPOS stays yours",
        text: "Take tap-and-go and EFTPOS payments on your own terminal, then record the method in ScanSell. It does not process card payments.",
      },
      {
        title: "Weekend market ready",
        text: "Offline selling, Quick Sale and Bluetooth receipt printing suit weekend markets, fetes and pop-up stalls.",
      },
    ],
    sections: [
      {
        heading: "GST-inclusive POS for Australian shops",
        body: [
          "Australia's goods and services tax (GST) is 10% on most sales. Many basic foods, some health and education items and exports are GST-free, which is different from being input-taxed. Shop prices are almost always quoted GST-inclusive, so a $22 item includes $2 of GST.",
          "ScanSell supports that way of working. Choose Australia during set-up and prices are treated as GST-inclusive, with the GST amount worked out on each line. Set a second rate or tax group at 0% for GST-free products so a basket mixing taxable and GST-free items comes out right. The tax summary report totals the GST collected over a period, which helps when you prepare your Business Activity Statement. ScanSell is not accounting or BAS software, so pass the figures to your accountant or bookkeeper, and check current GST rules with them or the Australian Taxation Office.",
          "Add your ABN in the business details and it prints on every receipt with your business name and address. If you are not registered for GST, you can still sell with ScanSell and leave the GST rate at zero.",
        ],
        bullets: [
          "GST-inclusive or exclusive pricing",
          "GST-free items in their own tax group",
          "ABN, name and address on receipts",
          "Tax summary report for each period",
        ],
      },
      {
        heading: "Weekend markets, fetes and small independents",
        body: [
          "Australian small business has a strong market culture: Saturday farmers markets, Sunday artisan markets, school fetes, night markets, surf-club stalls and pop-ups at festivals. Many sell at a small table with one phone and a card reader, and hit patchy coverage out of town.",
          "ScanSell works fully offline. Scan barcodes with the camera, use Quick Sale for handmade or fresh items with no barcode, and set up quick-add buttons for your top products. Put a sale on hold while someone finds their wallet, add discounts per item or per order, and let ScanSell work out the change. Cash rounding is applied where the country profile uses it, so five-cent rounding on cash totals is handled for you, while card sales are not rounded.",
          "Most customers pay by tap, using EFTPOS or a credit card on their phone or watch. Keep using your own terminal for that. In ScanSell, choose card for those sales, cash for coins and notes, or bank transfer for payments you check in your bank app. ScanSell records the method, so your daily totals can be matched to your terminal's settlement report. It cannot confirm that a transfer arrived.",
        ],
      },
      {
        heading: "Stock, receipts and end-of-day totals",
        body: [
          "Each product has a live stock count, with photos, SKUs, several barcodes and units such as each, kilogram or gram. Stock falls as you sell, low-stock alerts flag items to reorder, and the restock list groups them by supplier. Receive deliveries as one document and run a stocktake when counts drift.",
          "Print receipts on a 58 mm or 80 mm Bluetooth thermal printer, or share a PDF through email or any messaging app. Refunds and voids are saved as new records, so history stays intact. The free plan has no time limit and no ads. An optional ScanSell Pro plan, bought in the app, adds end-of-day closing with Z reports, full reports, product import, barcode labels and encrypted backups.",
          "Data stays on your phone. ScanSell does not sync several devices, so it suits a shop or stall with one register. An optional PIN or fingerprint lock keeps the till private.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell from Google Play",
        text: "Download the app on your Android phone or tablet. No account is needed to start.",
      },
      {
        title: "Choose Australia",
        text: "Set-up applies Australian dollars, GST and A4 paper. Add your business name, address and ABN.",
      },
      {
        title: "Check your GST rates",
        text: "Keep the standard 10% rate and add a 0% rate or tax group for GST-free products.",
      },
      {
        title: "Add products and sell",
        text: "Scan barcodes or add items by hand, pair a Bluetooth printer if you want one, and ring up your first sale.",
      },
    ],
    faqs: [
      {
        q: "Is there a free POS app for small businesses in Australia?",
        a: "ScanSell POS is free to start on Android. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no ads, within free limits such as 100 products. An optional ScanSell Pro plan, bought in the app, adds full reports, end-of-day closing, imports, exports, backups and labels.",
      },
      {
        q: "Does ScanSell show my ABN on receipts?",
        a: "Yes. Enter your ABN in the business details and it prints on every receipt, along with your business name and address.",
      },
      {
        q: "Can I take EFTPOS payments through ScanSell?",
        a: "No. ScanSell records EFTPOS or card as the payment method, but the payment goes through your own terminal or reader.",
      },
      {
        q: "Does it work at a market with no mobile coverage?",
        a: "Yes. Selling, stock, receipts, Bluetooth printing and reports all work offline. Internet is only needed for the optional Google sign-in and Google Sheets import.",
      },
      {
        q: "Can it prepare my BAS?",
        a: "No. It is not accounting software. It gives you a tax summary report and CSV or PDF exports (in ScanSell Pro) that you can pass to your accountant.",
      },
    ],
    related: [
      "/free-pos-app",
      "/free-pos-for-small-business",
      "/industries/market-stall-pos",
      "/industries/farmers-market-pos",
      "/industries/thrift-store-pos",
      "/countries/new-zealand",
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. New Zealand
  // ---------------------------------------------------------------------------
  {
    slug: "new-zealand",
    title: "Free POS App for New Zealand Small Business",
    description:
      "Free POS app for New Zealand small businesses: GST at 15% in your prices, GST number on receipts, barcode scanning and stock, working offline.",
    keywords: [
      "free pos app new zealand",
      "free pos for small business nz",
      "gst pos app nz",
      "eftpos pos app nz",
      "market stall pos nz",
      "cash register app nz",
    ],
    eyebrow: "POS app for New Zealand",
    h1: "A free POS app for small businesses in New Zealand",
    intro:
      "ScanSell POS turns an Android phone or tablet into a cash register set up for New Zealand shops: New Zealand dollars, GST-inclusive prices, your GST number on receipts and A4 paper. Free to start, and it works offline.",
    highlights: [
      {
        title: "New Zealand country profile",
        text: "Choose New Zealand during set-up and ScanSell uses New Zealand dollars, GST, NZ date formats and A4 paper.",
      },
      {
        title: "GST-inclusive prices",
        text: "Shelf prices in New Zealand include GST, currently 15%. ScanSell works out the GST portion of each sale.",
      },
      {
        title: "GST number on receipts",
        text: "Add your business name, address and GST number once, and they print on every receipt. Tax invoices for larger sales need the right details.",
      },
      {
        title: "EFTPOS terminal stays yours",
        text: "Take EFTPOS and contactless payments on your own terminal, then record the method in ScanSell.",
      },
      {
        title: "Works in the back of beyond",
        text: "Selling, stock and printing work without signal, handy for rural markets, roadside stalls and festival sites.",
      },
    ],
    sections: [
      {
        heading: "A POS app that understands GST at 15%",
        body: [
          "New Zealand has a single GST rate, currently 15%, and prices to consumers are quoted GST-inclusive. Some things, such as exports, are zero-rated, and some, such as financial services and residential rent, are exempt. With one main rate, set-up is short.",
          "Choose New Zealand during set-up and ScanSell treats prices as GST-inclusive, working out the GST portion of every line and showing it on the receipt. If you sell something zero-rated, add a 0% rate or tax group for it. The tax summary report shows the GST collected over a period, a useful starting point for your GST return. ScanSell is a till and stock app, not accounting software, so pass the figures to your accountant or bookkeeper and check current rules with them or Inland Revenue, since rates and rules can change.",
          "Add your GST number in the business details to show it on receipts. If you are not GST registered, leave it out and set the rate to zero.",
        ],
        bullets: [
          "GST-inclusive or exclusive pricing",
          "Zero-rated items in their own tax group",
          "GST number, name and address on receipts",
          "Tax summary report for each period",
        ],
      },
      {
        heading: "Weekend markets, roadside stalls and small independents",
        body: [
          "New Zealand small business runs on markets and honesty-box culture: the Saturday farmers market, the Sunday craft market, fruit stalls by the road, cafés in small towns, op shops and dairies (corner stores) on every other street. Coverage can be thin outside the cities, and many sellers work with only a phone and an EFTPOS terminal.",
          "ScanSell works fully offline. Scan barcodes with the camera, use Quick Sale for produce or handmade items with no barcode, and build quick-add buttons for the things you sell most. Put a sale on hold, apply a discount to an item or the whole order, and let the app work out change. Sell by weight using kilogram or gram units. Cash rounding is applied where the country profile uses it.",
          "Customers pay by EFTPOS, contactless card or phone, online banking transfer, or cash. Take card payments on your own terminal. ScanSell records the method you choose, so your daily totals can be matched to your terminal report. If a customer pays by bank transfer, check your banking app, because ScanSell cannot verify that money arrived.",
        ],
      },
      {
        heading: "Stock, receipts and customers",
        body: [
          "ScanSell keeps a live stock count for each product, with photos, SKUs, categories, several barcodes and units. Stock falls as you sell, low-stock alerts flag what to reorder, and a restock list groups items by supplier. Receive a delivery as one document, and run a stocktake when the numbers drift. Every change is kept in the stock history.",
          "Print receipts on a 58 mm or 80 mm Bluetooth thermal printer, or share them as a PDF by email or any messaging app. Refunds and voids are saved as new records. The customer ledger tracks store credit and tabs for regulars, with repayments and a list of overdue balances.",
          "The free plan has no time limit and no ads. An optional ScanSell Pro plan, bought in the app, adds end-of-day closing with Z reports, full reports, product import, labels and encrypted backups. Data stays on your phone, and ScanSell does not sync several devices, so it suits one register.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell from Google Play",
        text: "Download the app on your Android phone or tablet. No account is needed to start.",
      },
      {
        title: "Choose New Zealand",
        text: "Set-up applies New Zealand dollars, GST and A4 paper. Add your business name, address and GST number.",
      },
      {
        title: "Check your GST rate",
        text: "Keep the main rate and add a 0% rate or tax group if you sell zero-rated goods.",
      },
      {
        title: "Add products and sell",
        text: "Scan barcodes or add items by hand, pair a Bluetooth printer if you want one, and ring up your first sale.",
      },
    ],
    faqs: [
      {
        q: "Is there a free POS app for small businesses in New Zealand?",
        a: "ScanSell POS is free to start on Android. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no ads, within free limits such as 100 products. An optional ScanSell Pro plan, bought in the app, adds full reports, end-of-day closing, imports, exports, backups and labels.",
      },
      {
        q: "Does ScanSell handle GST at 15%?",
        a: "Yes. Choose New Zealand during set-up and prices are treated as GST-inclusive, with the GST portion worked out per line. Rates can change, so check current rules with your accountant or Inland Revenue.",
      },
      {
        q: "Can I take EFTPOS payments through the app?",
        a: "No. ScanSell records EFTPOS or card as the payment method, but the payment goes through your own terminal or reader.",
      },
      {
        q: "Will it work at a rural market with no signal?",
        a: "Yes. Selling, stock, receipts, Bluetooth printing and reports all work offline. Internet is only needed for the optional Google sign-in and Google Sheets import.",
      },
      {
        q: "Can I sell by weight?",
        a: "Yes. Products can use units such as each, kilogram, gram or litre, so you can price fruit, veg or bulk goods by weight.",
      },
    ],
    related: [
      "/free-pos-app",
      "/free-pos-for-small-business",
      "/industries/farmers-market-pos",
      "/industries/market-stall-pos",
      "/industries/cafe-pos",
      "/countries/australia",
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. Ireland
  // ---------------------------------------------------------------------------
  {
    slug: "ireland",
    title: "Free POS App for Small Business in Ireland",
    description:
      "Free POS and EPOS app for Irish small businesses: VAT-inclusive prices, VAT number on receipts, barcode scanning and stock control, working offline.",
    keywords: [
      "free pos app ireland",
      "free pos for small business ireland",
      "epos ireland",
      "vat pos app ireland",
      "farmers market pos ireland",
      "till app ireland",
    ],
    eyebrow: "POS app for Ireland",
    h1: "A free POS and EPOS app for small businesses in Ireland",
    intro:
      "ScanSell turns an Android phone or tablet into a till set up for Irish shops: euro, VAT-inclusive prices, your VAT number on receipts and A4 paper. Free to start, and it works without internet.",
    highlights: [
      {
        title: "Ireland country profile",
        text: "Choose Ireland during set-up and ScanSell uses the euro, VAT, Irish date formats and A4 paper for PDFs and label sheets.",
      },
      {
        title: "Several VAT rates",
        text: "Ireland has a standard rate of 23% and reduced rates. Set up the ones you charge and put products into tax groups.",
      },
      {
        title: "VAT number on receipts",
        text: "Add your business name, address and VAT number once, and they print on every receipt.",
      },
      {
        title: "Contactless on your terminal",
        text: "Take tap and chip-and-PIN payments on your own card machine, then record the method in ScanSell.",
      },
      {
        title: "Offline in a market or village shop",
        text: "Selling, stock and Bluetooth printing work with no signal, in a field, a hall or a shop with a poor connection.",
      },
    ],
    sections: [
      {
        heading: "VAT in Ireland, set up in minutes",
        body: [
          "Irish VAT has a standard rate of 23%, with reduced rates such as 13.5% and 9% for certain goods and services, and a zero rate on things like most basic food and children's clothing. Which rate applies depends on what you sell, and governments adjust rates from time to time, so check the current rate for each product with Revenue or your accountant.",
          "Prices in Irish shops include VAT, and ScanSell supports VAT-inclusive pricing, working out the VAT portion of each line. Put products into tax groups once, and a basket mixing a zero-rated loaf, a standard-rated gift and a reduced-rate item comes out right. The tax summary report totals the VAT you collected over a period, which helps when you prepare your return. ScanSell is a till and stock app, not accounting software, so pass the figures on to your accountant or bookkeeper.",
          "If you are VAT registered, add your VAT number in the business details and it prints on every receipt along with your shop name and address.",
        ],
        bullets: [
          "Several VAT rates and tax groups",
          "VAT-inclusive or VAT-exclusive pricing",
          "VAT number, name and address on receipts",
          "Tax summary report for each period",
        ],
      },
      {
        heading: "Farmers markets, craft stalls and small independents",
        body: [
          "Ireland's small-business scene is full of independents: the Saturday farmers market, the craft stall at a country fair, a bakery in a town square, a corner shop, a gift shop in a tourist village, a pop-up at a festival. Many of these are a few people with a table, a card reader and a phone, in places where the signal comes and goes.",
          "ScanSell works fully offline. Scan barcodes with the phone camera or a Bluetooth scanner, use Quick Sale for items with no barcode, and set quick-add buttons for fast sellers. Put a sale on hold while a customer decides, add discounts, and let the app work out change. Cash rounding is applied where the country profile uses it. Sell by weight with kilogram or gram units for cheese, veg or bread.",
          "Most customers tap their card or phone. Use your own card machine for that, and record the method in ScanSell, which does not process payments. Cash, card, bank transfer, store credit and split payments are all recorded. If you take a bank transfer, check your banking app, because ScanSell cannot confirm money arrived.",
        ],
      },
      {
        heading: "Stock, customers and receipts",
        body: [
          "Each product has a live stock level, with photos, SKUs, categories, several barcodes and units. Stock falls as you sell, low-stock alerts flag what to reorder, and the restock list groups items by supplier. Receive a delivery as one document and run a stocktake when numbers drift.",
          "A customer ledger tracks store credit and tabs for regulars, with repayments and an overdue list. Print receipts on a 58 mm or 80 mm Bluetooth thermal printer, or share a PDF by email or WhatsApp. Refunds and voids are saved as new records, so your history stays complete.",
          "The free plan has no time limit and no ads. An optional ScanSell Pro plan, bought in the app, adds end-of-day closing with Z reports, full reports, product import, labels and encrypted backups. The interface is available in English, along with Deutsch, Français and four Indian languages. Data stays on your phone. ScanSell does not sync several devices, so it suits one till.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell from Google Play",
        text: "Download the app on your Android phone or tablet. No account is needed to start.",
      },
      {
        title: "Choose Ireland",
        text: "Set-up applies euro, VAT and A4 paper. Add your business name, address and VAT number.",
      },
      {
        title: "Set your VAT rates",
        text: "Add the rates you charge, such as 23%, a reduced rate and zero, and assign products to tax groups.",
      },
      {
        title: "Add products and sell",
        text: "Scan barcodes or add items by hand, pair a Bluetooth printer if you want one, and ring up your first sale.",
      },
    ],
    faqs: [
      {
        q: "Is there a free POS app for small businesses in Ireland?",
        a: "ScanSell is free to start on Android. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no ads, within free limits such as 100 products. An optional ScanSell Pro plan, bought in the app, adds full reports, end-of-day closing, imports, exports, backups and labels.",
      },
      {
        q: "Does it handle Irish VAT rates?",
        a: "Yes. You can set several VAT rates and tax groups, price VAT-inclusive or exclusive, and print your VAT number on receipts. You enter the rates, so check the current ones with Revenue or your accountant.",
      },
      {
        q: "Can I take card payments with ScanSell?",
        a: "No. ScanSell records card as the payment method, but the payment goes through your own card machine or reader.",
      },
      {
        q: "Does it work at a market with no signal?",
        a: "Yes. Selling, stock, receipts, Bluetooth printing and reports all work offline. Internet is only needed for the optional Google sign-in and Google Sheets import.",
      },
      {
        q: "Is it an approved fiscal till?",
        a: "No. ScanSell is a till and stock app. It records sales and VAT and gives you reports and exports, but it is not a certified fiscal device.",
      },
    ],
    related: [
      "/free-pos-app",
      "/epos-till-system",
      "/industries/farmers-market-pos",
      "/industries/bakery-pos",
      "/industries/florist-pos",
      "/countries/united-kingdom",
    ],
  },

  // ---------------------------------------------------------------------------
  // 7. India
  // ---------------------------------------------------------------------------
  {
    slug: "india",
    title: "Free POS & Billing App for Indian Shops",
    description:
      "Free POS and billing app for Indian shops: GST with CGST, SGST and IGST, GSTIN on receipts, UPI QR Pay, khata and offline billing in Hindi and more.",
    keywords: [
      "free pos app india",
      "free billing app india",
      "gst billing app",
      "kirana billing app",
      "upi pos app",
      "khata app",
      "pos software for small shop india",
    ],
    eyebrow: "POS and billing app for India",
    h1: "A free POS and billing app for small shops in India",
    intro:
      "ScanSell turns an Android phone into a billing counter for Indian shops: rupees, GST with CGST, SGST and IGST, your GSTIN on receipts, UPI QR Pay and a khata for credit customers. Free to start, with offline billing and a Hindi, Telugu, Kannada and Tamil interface.",
    highlights: [
      {
        title: "India country profile",
        text: "Choose India during set-up and ScanSell uses rupees, GST, Indian date formats and UPI as a payment method. The India store listing is ScanSell POS: Billing & Stock.",
      },
      {
        title: "CGST, SGST and IGST",
        text: "Bills show the GST split for in-state and inter-state sales, with your GSTIN printed on every receipt.",
      },
      {
        title: "UPI and QR Pay",
        text: "Show your shop's UPI QR at checkout. The customer pays, you confirm it arrived, and the sale is recorded as UPI.",
      },
      {
        title: "Khata and udhaar",
        text: "Keep store credit for regulars, record repayments and see overdue balances, like a digital khata book.",
      },
      {
        title: "Hindi, Telugu, Kannada, Tamil",
        text: "Use the app in हिन्दी, తెలుగు, ಕನ್ನಡ, தமிழ் or English, so family members and helpers can use it comfortably.",
      },
    ],
    sections: [
      {
        heading: "GST billing with CGST, SGST and IGST",
        body: [
          "GST in India is charged at slab rates, and a sale within your state is split into CGST (central) and SGST (state), while a sale to another state is charged as IGST. The slabs and which goods fall in which slab have changed recently and can change again, so confirm current rates with your chartered accountant or the GST portal rather than relying on any app.",
          "ScanSell lets you set the GST rates you charge, assign products to the right rate, and print GST receipts with your shop name, address and GSTIN. Prices can be GST-inclusive, the usual MRP-style pricing for shops, or exclusive. The tax summary report totals the GST you collected over a period, giving your accountant a clear starting point for returns. ScanSell does not generate e-invoices (IRN) or file returns, so businesses that need them should use their accounting software for that step.",
          "If you want a more formal bill, ScanSell Pro adds an A4 or Letter invoice PDF, plus a receipt logo and footer. For a step-by-step on making a GST invoice, see our guide.",
        ],
        bullets: [
          "CGST, SGST and IGST on receipts",
          "GSTIN, shop name and address on every bill",
          "GST-inclusive (MRP) or exclusive pricing",
          "Tax summary report for each period",
        ],
      },
      {
        heading: "Kirana stores, street vendors and small shops",
        body: [
          "India's retail is millions of small shops: kirana and general stores, medical shops, sweet shops, mobile and electronics counters, tailors, stationery, street vendors and weekly haat sellers. Many have been running on a paper bill book, a calculator and a memory of who owes what.",
          "ScanSell replaces that on the phone you already carry. Scan the barcode on packaged goods with the camera or a Bluetooth scanner, use Quick Sale for loose items such as vegetables or sweets, and sell by kg, gram or litre. Add quick-add buttons for your top items, hold one customer's bill while you serve another, and apply a discount to a line or the whole order. Everything works offline, so a poor 4G signal in the market does not stop billing.",
          "Indian customers pay by UPI, cash, card and sometimes on credit. Turn on QR Pay to show your shop's UPI QR on screen, and mark the sale as paid once you see the payment arrive on your phone or soundbox. ScanSell cannot verify that money arrived, so you confirm it. Cards go through your own card machine, and ScanSell only records the method.",
        ],
      },
      {
        heading: "Khata, stock and receipts in your language",
        body: [
          "The customer ledger works as a digital khata. Give a regular customer store credit, record partial payments with Pay later or part-paid sales, take repayments, and view the list of open and overdue balances. The free plan allows up to 5 open store-credit accounts, with more in ScanSell Pro.",
          "Stock is live for every product: it falls as you sell, low-stock alerts show what to reorder, and a restock list groups items by supplier, handy when the wholesaler's rep calls. Receive a delivery as one document and use stocktake to correct counts. Print on a 58 mm or 80 mm Bluetooth thermal printer, or share a PDF on WhatsApp, the way most customers want it.",
          "The free plan has no time limit and no ads. An optional ScanSell Pro plan, bought in the app, adds full reports, end-of-day closing, product import, barcode labels and encrypted backups. Data stays on your phone, with no web dashboard, and ScanSell does not sync several devices, so it suits one counter.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell from Google Play",
        text: "Download the app on your Android phone. No account is needed to start.",
      },
      {
        title: "Choose India and your language",
        text: "Set-up applies rupees, GST and UPI. Pick English, हिन्दी, తెలుగు, ಕನ್ನಡ or தமிழ், then add your shop name, address and GSTIN.",
      },
      {
        title: "Add your products and GST rates",
        text: "Scan barcodes, add loose items by hand or import a CSV, and set the GST rate for each product.",
      },
      {
        title: "Turn on QR Pay and start billing",
        text: "Add your UPI details for QR Pay, pair a Bluetooth printer if you want paper bills, and make your first sale.",
      },
    ],
    faqs: [
      {
        q: "Is there a free billing app for small shops in India?",
        a: "ScanSell is free to start on Android. Billing, scanning, stock, customers, receipts and printing are free with no time limit and no ads, within free limits such as 100 products. An optional ScanSell Pro plan, bought in the app, adds full reports, end-of-day closing, imports, exports, backups and labels.",
      },
      {
        q: "Does it support GST with CGST, SGST and IGST?",
        a: "Yes. It shows the GST split on receipts and prints your GSTIN. You set the rates yourself, so check current slabs with your chartered accountant or the GST portal.",
      },
      {
        q: "Does QR Pay confirm the UPI payment?",
        a: "No. QR Pay shows your shop's UPI QR at checkout, but ScanSell cannot see your bank. You confirm the payment arrived before completing the sale.",
      },
      {
        q: "Can I keep a khata for credit customers?",
        a: "Yes. Store credit, repayments and a list of overdue balances are built in. The free plan allows 5 open store-credit accounts.",
      },
      {
        q: "Does it generate e-invoices or file GST returns?",
        a: "No. ScanSell does not generate e-invoice IRNs or file returns. It records sales, prints GST receipts and gives you a tax summary for your accountant.",
      },
    ],
    related: [
      "/billing-app",
      "/industries/kirana-store-billing",
      "/guides/make-a-gst-invoice-on-your-phone",
      "/free-pos-app",
      "/receipt-printer-app",
      "/countries/united-kingdom",
    ],
  },
];

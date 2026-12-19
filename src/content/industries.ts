import type { LandingPage } from "./types";

/**
 * Industry landing pages, rendered at /industries/[slug].
 * Every claim must match CONTENT_GUIDE.md §1. Nothing from §2.
 */
export const industries: LandingPage[] = [
  // ---------------------------------------------------------------------------
  // 1. Food trucks
  // ---------------------------------------------------------------------------
  {
    slug: "food-truck-pos",
    title: "Food Truck POS App – Free, Works Offline",
    description:
      "Free food truck POS app for Android. Take orders and tips offline at events, track ingredients with recipes and print receipts on a Bluetooth printer.",
    keywords: [
      "food truck pos",
      "pos for food trucks",
      "food truck cash register",
      "food truck pos app",
      "offline pos for events",
      "mobile pos for food vendors",
    ],
    eyebrow: "For food trucks",
    h1: "Food truck POS that keeps selling with no signal",
    intro:
      "ScanSell POS is a free food truck POS app for Android. Ring up orders fast at the window, take tips and track every ingredient, even in a festival field with no internet.",
    highlights: [
      {
        title: "Works with no signal",
        text: "Sales, receipts and reports are saved on your phone. A packed festival or a car park with weak coverage does not stop the queue.",
      },
      {
        title: "Quick-add menu buttons",
        text: "Put your best sellers on quick-add buttons and use Quick Sale for one-off items, so a typical order takes a few taps.",
      },
      {
        title: "Recipes that count ingredients",
        text: "Set up a burger as a recipe of bun, patty and cheese. Every sale takes those components out of stock.",
      },
      {
        title: "Tips and split payments",
        text: "Add a tip at checkout and split a bill between cash and card. Card payments run on your own terminal; ScanSell records them.",
      },
      {
        title: "Receipts from a small printer",
        text: "Print on a 58 mm or 80 mm Bluetooth thermal printer, or send a PDF receipt by WhatsApp or email.",
      },
      {
        title: "End-of-day cash count",
        text: "Count the cash box, record pay-outs for supplies and close the day with a numbered Z report.",
      },
    ],
    sections: [
      {
        heading: "A food truck cash register that fits in the hatch",
        body: [
          "Counter space in a truck is tight, and a traditional till takes room you need for napkins, sauces and the card terminal. ScanSell turns the Android phone or tablet you already carry into a food truck cash register. Mount it by the serving window, set up your menu once, and each order becomes a few taps: choose the items, adjust the quantity, pick how the customer pays and complete the sale.",
          "Menu items get prices, colour-coded categories and optional photos, so a new helper finds the right button in the middle of a rush. Daily specials without a fixed price go through Quick Sale. If a customer wants to add a drink while you are already serving the next person, hold their sale and resume it a moment later.",
          "Because ScanSell stores everything on the device, you are not relying on mobile data at a busy event. Thousands of visitors sharing one cell tower is exactly when an online-only food truck POS tends to hang. With ScanSell, the sale is saved the moment you complete it, with or without coverage.",
        ],
      },
      {
        heading: "Track ingredients, not just sales",
        body: [
          "Running out of buns at 7 pm on a Saturday costs more than a slow morning. In ScanSell you can build menu items as recipes from stock items such as buns, patties, cheese slices and cups. Every sale deducts those components, so the stock screen reflects what is actually left in the fridge and the dry store.",
          "Set a low-stock level for each ingredient and the app alerts you before you run short. The restock list groups what you need by supplier, which makes the morning wholesale run quicker. When a delivery arrives, receive it as one stock document with many lines instead of editing items one by one.",
        ],
        bullets: [
          "Units such as each, kg, g and litre for ingredients",
          "Stock adjustments with a reason, for spoilage or staff meals",
          "A full movement history for every item",
        ],
      },
      {
        heading: "Closing up after the event",
        body: [
          "When the generator goes quiet, open the end-of-day screen. Count the notes and coins in the cash box, record any pay-ins or pay-outs (a float top-up, ice bought on site) and ScanSell compares your count with the cash it expected. The day closes with a numbered Z report that you can export as a PDF or CSV for your bookkeeping.",
          "Reports show sales by day, week and month, your best sellers, profit and how customers paid. Comparing two event days tells you which pitches are worth the fee and which menu items to drop. Back up your data to an encrypted file and keep a copy on Google Drive through the phone's file picker, so a dropped phone does not take your sales history with it.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell from Google Play",
        text: "Download the free app on your Android phone or tablet. No sign-up is needed to start selling.",
      },
      {
        title: "Add your menu",
        text: "Create items with prices and categories, or import them from a CSV file or a Google Sheet. Turn combo items into recipes.",
      },
      {
        title: "Pair a printer, or go paperless",
        text: "Connect a 58 mm or 80 mm Bluetooth thermal printer, or skip printing and share receipts as PDFs.",
      },
      {
        title: "Open the window",
        text: "Tap items, take payment and close the day with a cash count and a Z report.",
      },
    ],
    faqs: [
      {
        q: "Does this food truck POS work without internet?",
        a: "Yes. ScanSell saves sales, stock and receipts on your device, so you can sell at events with no mobile signal. Internet is only used for the optional Google sign-in and for Google Sheets import.",
      },
      {
        q: "Can I take card payments with ScanSell?",
        a: "ScanSell records card payments but does not process them. Take the payment on your own card terminal, then mark the sale as paid by card in the app. You can also split a bill between cash and card.",
      },
      {
        q: "Can it track ingredients for my menu items?",
        a: "Yes. Build a menu item as a recipe of stock components. Each sale deducts the components, and low-stock alerts tell you before an ingredient runs out.",
      },
      {
        q: "Does ScanSell support tips?",
        a: "Yes. You can add a tip to a sale at checkout.",
      },
      {
        q: "Can I use it for kitchen tickets or table orders?",
        a: "No. ScanSell is built for counter and window service. It has no kitchen display, kitchen printing or table management.",
      },
      {
        q: "How much does the app cost?",
        a: "ScanSell is free to download on Google Play. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no ads. An optional ScanSell Pro plan, bought in the app as a monthly or yearly subscription or a one-time Lifetime purchase, adds full reports, end-of-day closing, product imports, exports, encrypted backups, barcode labels and receipt branding.",
      },
    ],
    related: [
      "/offline-pos",
      "/receipt-printer-app",
      "/industries/market-stall-pos",
      "/industries/cafe-pos",
      "/guides/set-up-a-till-for-a-market-stall",
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Retail stores
  // ---------------------------------------------------------------------------
  {
    slug: "retail-store-pos",
    title: "Retail POS App for Small Stores",
    description:
      "Free retail POS app for small shops. Scan barcodes, track stock, print price tags and receipts, and see sales reports on your Android phone or tablet.",
    keywords: [
      "retail pos",
      "pos for retail store",
      "retail point of sale",
      "retail pos app",
      "small shop pos",
      "retail pos system android",
    ],
    eyebrow: "For retail stores",
    h1: "Retail POS for small shops, on your Android phone",
    intro:
      "ScanSell is a free retail POS app that scans barcodes, keeps stock counts right and prints receipts, free to start and without a back-office computer.",
    highlights: [
      {
        title: "Scan with the camera or a scanner",
        text: "Use the phone camera with continuous scanning, or connect a USB or Bluetooth barcode scanner that works in keyboard mode.",
      },
      {
        title: "Stock that moves with every sale",
        text: "Sales, deliveries and adjustments all update stock, and every movement is listed in the item's history.",
      },
      {
        title: "Barcode labels and price tags",
        text: "Print barcode labels and shelf price tags for items that arrive without codes, on A4 or Letter sticker sheets or label rolls.",
      },
      {
        title: "Customers and price lists",
        text: "Keep a customer list with purchase history, and give trade customers their own wholesale price list.",
      },
      {
        title: "Tax set up for your country",
        text: "Sales tax, VAT or GST, tax-inclusive or exclusive prices, and your tax number on every receipt.",
      },
      {
        title: "Clean refunds",
        text: "Refunds and voids are saved as new reversal records, so the original sale is never changed and your history adds up.",
      },
    ],
    sections: [
      {
        heading: "What a small retail point of sale needs to do",
        body: [
          "A retail point of sale has three jobs: take the money quickly, keep stock numbers honest and tell you what is selling. Large retail systems do this with a server, several terminals and a subscription per register. A small shop with one counter needs the same three jobs done on one device. ScanSell runs the whole retail POS on an Android phone or tablet, so your counter can be a small shelf by the door.",
          "At the counter, scan items with the camera or a handheld scanner, search by name for anything without a label, and apply an item or order discount. ScanSell calculates change, records the payment method and lets you print a receipt or send a PDF. Cash, card (through your own terminal), bank transfer, store credit and split payments are all supported.",
        ],
      },
      {
        heading: "Keep your shelves and your numbers in step",
        body: [
          "Stock changes every time something sells or arrives from a supplier. ScanSell records each change: a sale deducts stock, and a delivery is received as one document with many lines. When a shelf count does not match the screen, a stock adjustment with a reason (damaged, lost, sample) fixes the number and leaves a trail you can check later.",
          "Before a busy season, run a stocktake by scanning shelf by shelf. Low-stock alerts and a restock list grouped by supplier tell you what to order. Products can carry several barcodes, an SKU, a photo and variants such as size or colour, so one product record covers the same item bought from two different suppliers.",
        ],
        bullets: [
          "Import your product list from CSV, with a preview before anything is saved",
          "Or import directly from a shared Google Sheet",
          "Export products and sales to CSV whenever you need them",
        ],
      },
      {
        heading: "Retail reports that answer real questions",
        body: [
          "Which ten items paid the rent this month? How much of the takings came in by card rather than cash? ScanSell's reports cover sales by day, week and month, best sellers, profit, tax and payment methods. Each one exports to CSV or PDF for your accountant.",
          "At closing, count the till, record pay-ins and pay-outs and save a numbered Z report. Because your data stays on the device, make encrypted backup files and keep a copy somewhere safe, such as Google Drive. If the phone is lost or replaced, restore the backup on the new device and carry on.",
        ],
      },
    ],
    steps: [
      {
        title: "Download from Google Play",
        text: "Install the free app on an Android phone or tablet. No account is needed.",
      },
      {
        title: "Choose your country",
        text: "Currency, tax system and payment methods are set up for you, and you can change them in Settings.",
      },
      {
        title: "Load your products",
        text: "Scan items in one by one, or import a CSV file or a Google Sheet with the whole range.",
      },
      {
        title: "Open the till",
        text: "Start selling, print or share receipts, and close each day with a cash count and a Z report.",
      },
    ],
    faqs: [
      {
        q: "Can I use a handheld barcode scanner with this retail POS?",
        a: "Yes. USB and Bluetooth barcode scanners that work in keyboard (HID) mode are supported, as well as the phone's camera.",
      },
      {
        q: "Can I print my own barcode labels?",
        a: "Yes. ScanSell prints barcode labels, QR labels and shelf price tags in batches, as PDFs for A4 or Letter sticker sheets or label rolls.",
      },
      {
        q: "Does ScanSell work across several tills?",
        a: "Not today. Each device keeps its own data, and ScanSell does not sync between phones or tills, so it suits shops that sell from one counter.",
      },
      {
        q: "Does it handle products in different sizes and colours?",
        a: "Yes. Products can have variants such as size and colour.",
      },
      {
        q: "Is my sales data stored in the cloud?",
        a: "No. Your data stays on your phone or tablet. You can create encrypted backup files and save them wherever you choose, including Google Drive.",
      },
      {
        q: "Is ScanSell free for retail shops?",
        a: "Yes, to start. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no ads. An optional ScanSell Pro plan, bought in the app as a monthly or yearly subscription or a one-time Lifetime purchase, adds full reports, end-of-day closing, product imports, exports, encrypted backups, barcode labels and receipt branding.",
      },
    ],
    related: [
      "/barcode-scanner-pos",
      "/inventory-management-app",
      "/barcode-label-maker",
      "/industries/boutique-pos",
      "/guides/how-to-choose-a-pos-system",
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Cafés and coffee shops
  // ---------------------------------------------------------------------------
  {
    slug: "cafe-pos",
    title: "Café POS App for Coffee Shops",
    description:
      "Free café and coffee shop POS for Android. Quick-add drinks, tips, recipes that deduct milk and beans, Bluetooth receipts and an end-of-day cash count.",
    keywords: [
      "café pos",
      "cafe pos",
      "coffee shop pos",
      "pos for cafe",
      "coffee shop pos app",
      "cafe cash register app",
    ],
    eyebrow: "For cafés and coffee shops",
    h1: "Café POS for counter-service coffee shops",
    intro:
      "ScanSell is a free coffee shop POS for Android. Ring up a round of flat whites in a few taps, take tips, and know how much milk and coffee you used today.",
    highlights: [
      {
        title: "Drinks in a few taps",
        text: "Quick-add buttons and colour-coded categories keep coffee, tea and pastries one tap away at the counter.",
      },
      {
        title: "Recipes for every drink",
        text: "A latte can deduct beans, milk and a cup from stock each time it is sold.",
      },
      {
        title: "Tips at the counter",
        text: "Add a tip at checkout, and split a bill between cash and card when friends pay separately.",
      },
      {
        title: "Hold an order",
        text: "Park an order while a customer chooses a pastry, serve the next person, then pick it up again.",
      },
      {
        title: "Receipts on request",
        text: "Print on a Bluetooth thermal printer or send a PDF receipt by email or WhatsApp.",
      },
      {
        title: "Close in minutes",
        text: "Count the till, note pay-outs and save a numbered Z report before you lock up.",
      },
    ],
    sections: [
      {
        heading: "A coffee shop POS built for the 8 am queue",
        body: [
          "Most coffee shops live on the morning rush. Customers order at the counter, pay and wait at the end of the bar. A café POS for that flow has to be fast before anything else. ScanSell puts your drinks on colour-coded quick-add buttons, so whoever is on the till taps two flat whites and a croissant and takes payment in seconds.",
          "Cup sizes can be set up as variants, and today's special goes through Quick Sale. If someone at the front cannot decide, hold their order, serve the next customer and resume it when they are ready. Tips can be added at checkout, and a bill can be split between cash and card, with the card part taken on your own card terminal.",
        ],
      },
      {
        heading: "Know where your milk, beans and cups go",
        body: [
          "Café margins depend on waste. In ScanSell a drink can be a recipe that deducts its ingredients, for example 18 g of coffee beans, 0.2 litres of milk and one cup for a latte. Units such as g, kg and litre are supported, so stock levels match the way you buy. Low-stock alerts warn you when beans or cups run low, and the restock list sorts what to order by supplier.",
          "Pastries delivered each morning can be received as one stock document. At the end of the day, record anything unsold as a stock adjustment with a reason such as waste, so the profit report reflects what really happened. After a few weeks, each item's stock history shows which bakes you are over-ordering.",
        ],
      },
      {
        heading: "Closing the café, and what ScanSell is not",
        body: [
          "After the last customer, open the end-of-day screen and count the till. Record a pay-out for the milk you bought from the shop next door, and the app shows the difference between expected and counted cash. Each day closes with a numbered Z report, and reports show sales by day, week and month, best sellers, profit and payment methods, ready to export as CSV or PDF.",
          "ScanSell is a counter-service café POS. It has no table plans, kitchen printing or kitchen display, so it suits takeaway counters, kiosks and coffee carts rather than restaurants with table service. If that matches how you work, you get a complete till for free, with your data kept on your own device.",
        ],
      },
    ],
    steps: [
      {
        title: "Install the app",
        text: "Get ScanSell free from Google Play on an Android phone or tablet. No sign-up needed.",
      },
      {
        title: "Build your menu",
        text: "Add drinks and food with prices and categories, set sizes as variants and turn drinks into recipes.",
      },
      {
        title: "Connect a printer if you want one",
        text: "Pair a 58 mm or 80 mm Bluetooth thermal printer, or share receipts as PDFs only.",
      },
      {
        title: "Serve the queue",
        text: "Sell at the counter all day and close with a cash count and a Z report.",
      },
    ],
    faqs: [
      {
        q: "Is this café POS suitable for table service?",
        a: "No. ScanSell is designed for counter service. It has no table management, kitchen printing or kitchen display.",
      },
      {
        q: "Can I take tips?",
        a: "Yes. You can add a tip to a sale at checkout.",
      },
      {
        q: "Can drinks deduct ingredients from stock?",
        a: "Yes. Set up a drink as a recipe of stock items such as beans, milk and cups, and each sale deducts them.",
      },
      {
        q: "Can customers get a receipt on their phone?",
        a: "Yes. Share the receipt as a PDF by email, WhatsApp or another messaging app, or print it on a Bluetooth thermal printer.",
      },
      {
        q: "Does it keep working if the café Wi-Fi goes down?",
        a: "Yes. ScanSell works offline and saves every sale on the device, so a Wi-Fi outage does not stop the till.",
      },
    ],
    related: [
      "/receipt-printer-app",
      "/offline-pos",
      "/industries/bakery-pos",
      "/industries/food-truck-pos",
      "/cash-register-app",
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. Market stalls, craft fairs and pop-ups
  // ---------------------------------------------------------------------------
  {
    slug: "market-stall-pos",
    title: "Market Stall POS & Till App",
    description:
      "Market stall POS and till app for Android. Sell offline at markets, fairs and pop-ups, take cash, card and QR payments, and see what each market made.",
    keywords: [
      "market stall pos",
      "till for market stall",
      "pos for craft fairs",
      "pop-up shop pos",
      "farmers market pos",
      "market stall till app",
    ],
    eyebrow: "For market stalls, fairs and pop-ups",
    h1: "Market stall POS and till in your pocket",
    intro:
      "ScanSell turns your Android phone into a market stall POS. Take cash, card and QR payments, count the stock you brought, and know what you made before you pack the van.",
    highlights: [
      {
        title: "No Wi-Fi needed",
        text: "Every sale is saved on your phone, so an outdoor pitch or a church hall with no signal is no problem.",
      },
      {
        title: "Quick cash with change",
        text: "Enter the cash handed over and ScanSell shows the change, with cash rounding where your country uses it.",
      },
      {
        title: "Show your payment QR",
        text: "QR Pay displays your payment QR code at checkout. You confirm the money has arrived before completing the sale.",
      },
      {
        title: "Count what you brought",
        text: "Run a quick stocktake before and after a market to see exactly what sold and what came home.",
      },
      {
        title: "Your own price tags",
        text: "Print barcode labels and price tags for handmade or unlabelled goods on sticker sheets or label rolls.",
      },
      {
        title: "A report for every market",
        text: "Close each market day with a cash count and a numbered Z report, then compare markets over time.",
      },
    ],
    sections: [
      {
        heading: "A till for a market stall that fits in your apron",
        body: [
          "Markets, craft fairs, car boot sales and pop-up shops all have the same problem: no counter, no power socket and often no Wi-Fi. A market stall POS has to run on something you can hold in one hand. ScanSell runs on the Android phone already in your pocket, and it keeps working offline because every sale is stored on the device.",
          "Set up your products once with prices, categories and photos. At the stall, tap items or scan a barcode with the camera, and use Quick Sale for one-off pieces or bundle prices you agree on the spot. If a customer wants to keep browsing after you have started their sale, hold it and serve someone else in the meantime.",
        ],
      },
      {
        heading: "Cash, card and QR payments at the stall",
        body: [
          "Cash is still common at markets. Enter the amount handed over and ScanSell shows the change to give back. For card payments, use your own card reader and record the sale as card in ScanSell; the app does not process cards itself. Split payments cover the customer who pays part in cash and the rest by card.",
          "QR Pay shows your payment QR code on screen for the customer to scan with their banking or payment app. ScanSell cannot see your account, so check that the payment has arrived before you complete the sale. For receipts, most market customers are happy with a PDF sent by WhatsApp or email, and a small 58 mm Bluetooth thermal printer covers anyone who wants paper.",
        ],
      },
      {
        heading: "Know what sold at each market",
        body: [
          "Treat each market day as its own trading day. Before you leave home, run a stocktake on what you are packing. At the end of the day, count the cash tin, record pay-outs such as the pitch fee, and close the day with a numbered Z report. Comparing those reports week by week shows which markets are worth the early start.",
          "The best sellers report tells you what to bring more of next time, and the profit report shows whether a busy market actually paid once costs are counted. Export any report to CSV or PDF for your records. Back up to an encrypted file after each market so your sales history is safe if your phone is lost in a field.",
        ],
        bullets: [
          "Pay-ins and pay-outs for float and pitch fees",
          "Sales by day, week and month",
          "Low-stock alerts on the items you sell out of",
        ],
      },
    ],
    steps: [
      {
        title: "Download ScanSell",
        text: "Install the free app from Google Play. No sign-up is needed.",
      },
      {
        title: "Add your stock",
        text: "Enter products with prices and photos, or import a CSV. Print price tags for anything unlabelled.",
      },
      {
        title: "Set up payments",
        text: "Turn on cash, card and QR Pay, add your payment QR, and pair a Bluetooth printer if you want paper receipts.",
      },
      {
        title: "Sell and close",
        text: "Trade all day offline, then count the cash tin and save the day's Z report.",
      },
    ],
    faqs: [
      {
        q: "Can I use ScanSell as a till at a market with no Wi-Fi?",
        a: "Yes. ScanSell works offline and stores every sale on your phone, so it keeps working at outdoor markets and fairs with no signal.",
      },
      {
        q: "Do I need a card reader?",
        a: "Only if you want to accept cards. ScanSell records card payments but does not process them, so card payments go through your own reader.",
      },
      {
        q: "Can customers pay by scanning a QR code?",
        a: "Yes. QR Pay shows your payment QR at checkout. Check your own payment app to confirm the money arrived, then complete the sale.",
      },
      {
        q: "Can I see how much I made at each market?",
        a: "Yes. Close each market day with a cash count and a numbered Z report, and use the sales and profit reports to compare markets.",
      },
      {
        q: "Can I print price tags for my stall?",
        a: "Yes. ScanSell prints barcode labels and price tags as PDFs for sticker sheets or label rolls.",
      },
    ],
    related: [
      "/guides/set-up-a-till-for-a-market-stall",
      "/epos-till-system",
      "/offline-pos",
      "/industries/food-truck-pos",
      "/barcode-label-maker",
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. Grocery and convenience stores
  // ---------------------------------------------------------------------------
  {
    slug: "grocery-store-pos",
    title: "Grocery & Convenience Store POS App",
    description:
      "Free grocery and convenience store POS. Scan barcodes, sell by weight, get low-stock alerts, reorder by supplier and keep customer tabs, all offline.",
    keywords: [
      "grocery store pos",
      "convenience store pos",
      "pos for corner shop",
      "grocery pos app",
      "convenience store cash register",
      "corner shop till",
    ],
    eyebrow: "For grocery and convenience stores",
    h1: "Grocery store POS for corner shops and convenience stores",
    intro:
      "Scan packaged goods, sell fruit and veg by weight, and keep hundreds of lines in stock with a free grocery store POS for Android.",
    highlights: [
      {
        title: "Fast barcode checkout",
        text: "Continuous camera scanning, or a USB or Bluetooth scanner in keyboard mode for high-volume counters.",
      },
      {
        title: "Sell by weight",
        text: "Loose produce and deli items use kg or g units. Type the weight from your scale and the line is priced.",
      },
      {
        title: "Several barcodes per item",
        text: "Keep one product record when a supplier changes the packaging or you stock the same item from two sources.",
      },
      {
        title: "Reorder by supplier",
        text: "Low-stock alerts feed a restock list grouped by supplier, ready for your next order.",
      },
      {
        title: "Import your range",
        text: "Load hundreds of products from a CSV file, with a preview, or from a shared Google Sheet.",
      },
      {
        title: "Tabs for regulars",
        text: "Let trusted customers pay later, record repayments and see who is overdue.",
      },
    ],
    sections: [
      {
        heading: "Fast checkout for a convenience store",
        body: [
          "A convenience store counter sees short visits all day: milk, bread, a paper, a top-up. Speed matters more than anything. In ScanSell, continuous camera scanning adds each item as you pass it in front of the phone, and a USB or Bluetooth barcode scanner in keyboard mode works for counters that scan all day. Product search covers loose items, and Quick Sale handles anything without a barcode.",
          "Weighed goods such as loose fruit, vegetables, nuts or deli counter items use kg or g units. Weigh them on your scale, type the weight, and ScanSell prices the line. Take cash with automatic change, card through your own terminal, or a split of both. The receipt can be printed on a Bluetooth thermal printer or sent as a PDF.",
        ],
      },
      {
        heading: "Stock control for hundreds of grocery lines",
        body: [
          "A corner shop carries hundreds or thousands of lines from several suppliers, and stock problems show up as empty shelves or out-of-date stock in the back. Set a low-stock level on each product and ScanSell alerts you before a line runs out. The restock list groups everything you need by supplier, so placing the cash-and-carry or wholesaler order takes minutes.",
          "When a delivery arrives, receive it as one stock document by scanning each barcode. Run a stocktake aisle by aisle when numbers drift, and use stock adjustments with a reason, such as damaged or out of date, for items you throw away. Each product's movement history shows every sale, delivery and adjustment, so you can see where stock went.",
        ],
        bullets: [
          "CSV import with a preview and a sample file",
          "Import from a shared Google Sheet",
          "Several barcodes and an SKU per product",
        ],
      },
      {
        heading: "Mixed tax rates, regulars and closing the day",
        body: [
          "Groceries often mix tax rates: basic food at one rate and soft drinks or household goods at another. Tax groups in ScanSell let you assign the right rate to each product, with tax-inclusive or tax-exclusive prices and a tax summary report. Rules differ by country and change over time, so confirm the rates for your products with your accountant or tax office.",
          "Regular customers can run a tab: sell on pay later, record repayments and check the list of open and overdue balances. At closing, count the till, record pay-ins and pay-outs and save a numbered Z report. Sales, best sellers, profit and payment method reports export to CSV or PDF whenever your accountant asks.",
        ],
      },
    ],
    steps: [
      {
        title: "Install on Android",
        text: "Download ScanSell free from Google Play on a phone or tablet. No sign-up needed.",
      },
      {
        title: "Import your products",
        text: "Use the sample CSV file to bring in your range with prices, barcodes and tax groups.",
      },
      {
        title: "Set stock levels",
        text: "Enter current stock and low-stock levels, and link products to suppliers.",
      },
      {
        title: "Start scanning",
        text: "Sell at the counter, reorder from the restock list and close each day with a Z report.",
      },
    ],
    faqs: [
      {
        q: "Can I sell loose items by weight?",
        a: "Yes. Products can use kg or g units. Weigh the item on your scale, enter the weight at checkout and ScanSell prices it.",
      },
      {
        q: "Can I use a barcode scanner with this grocery store POS?",
        a: "Yes. Use the phone camera with continuous scanning, or a USB or Bluetooth barcode scanner that works in keyboard (HID) mode.",
      },
      {
        q: "Can it handle different tax rates for food and other goods?",
        a: "Yes. Tax groups let you set a different rate per product, with inclusive or exclusive prices. Check current rates with your accountant.",
      },
      {
        q: "Can regular customers buy on credit?",
        a: "Yes. Sell on pay later, record repayments against the customer and see a list of open and overdue balances.",
      },
      {
        q: "Can I import my existing product list?",
        a: "Yes. Import from a CSV file, with a preview before anything is saved, or from a shared Google Sheet.",
      },
      {
        q: "Does it work with several tills at once?",
        a: "No. ScanSell keeps data on one device and does not sync between tills, so it fits shops with a single counter.",
      },
    ],
    related: [
      "/inventory-management-app",
      "/barcode-scanner-pos",
      "/industries/kirana-store-billing",
      "/guides/inventory-management-for-small-shops",
      "/pos-system-for-small-business",
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. Kirana stores (India)
  // ---------------------------------------------------------------------------
  {
    slug: "kirana-store-billing",
    title: "Kirana Store Billing App with GST",
    description:
      "Free kirana store billing app with GST bills, UPI QR, udhaar khata and stock. Works offline in Hindi, Telugu, Kannada, Tamil and English on Android.",
    keywords: [
      "kirana store billing app",
      "billing app for kirana",
      "grocery billing software",
      "kirana billing app",
      "gst billing app for shop",
      "udhaar khata app",
    ],
    eyebrow: "For kirana stores",
    h1: "Kirana store billing app with GST, UPI QR and khata",
    intro:
      "ScanSell is a free billing app for kirana and general stores. Make GST bills in ₹, show your UPI QR, keep the udhaar khata and work fully offline, in Hindi, Telugu, Kannada, Tamil or English.",
    highlights: [
      {
        title: "GST bills",
        text: "GST with CGST and SGST, or IGST, and your GSTIN printed on every bill.",
      },
      {
        title: "UPI QR at the counter",
        text: "QR Pay shows your UPI QR for the customer to scan. Confirm the payment in your own UPI app, then complete the bill.",
      },
      {
        title: "Digital khata",
        text: "Sell on udhaar, take part payments, record repayments and see who is overdue.",
      },
      {
        title: "Your language",
        text: "Use the app in हिन्दी, తెలుగు, ಕನ್ನಡ, தமிழ் or English.",
      },
      {
        title: "Loose items by kg",
        text: "Rice, dal, sugar and atta can be sold by kg or g. Enter the weight and the bill is calculated.",
      },
      {
        title: "No internet needed",
        text: "Billing, stock and reports work offline, so a patchy network never stops the counter.",
      },
    ],
    sections: [
      {
        heading: "Billing for a kirana shop, without a computer",
        body: [
          "Many kirana owners run the shop with a bill book, a khata notebook and a good memory. ScanSell keeps all three on your Android phone. Scan the barcode on packaged goods such as biscuits, soap or oil with the phone camera, search by name for loose items, and use Quick Sale for anything not yet in the list.",
          "Loose groceries like rice, dal, sugar and atta are sold by kg or g: weigh on your scale, type the weight and ScanSell works out the amount. Print the bill on a 58 mm or 80 mm Bluetooth thermal printer, or send it as a PDF on WhatsApp. Because the kirana store billing app works offline, a weak network or no internet at all does not stop billing.",
        ],
      },
      {
        heading: "GST, UPI and khata in one billing app for kirana",
        body: [
          "Choose India during set-up and ScanSell uses ₹, GST-inclusive prices and Indian payment methods such as UPI. Bills show CGST and SGST for sales within your state, or IGST where it applies, along with your GSTIN, and the tax summary report helps at return time. GST rates and invoice rules change, so confirm which rates apply to your items, and whether you need to be registered, with your CA. ScanSell does not generate e-invoices (IRN).",
          "For UPI, add your shop's QR once. At checkout QR Pay shows it on screen, the customer scans and pays, and you complete the bill after checking the payment in your UPI app or speaker. ScanSell cannot see your bank account, so that final check is yours. For regular customers, sell on udhaar or take part payment now and the rest later. The customer ledger keeps every bill and repayment, and the debts list shows open and overdue khata balances.",
        ],
      },
      {
        heading: "Stock, distributor orders and daily hisaab",
        body: [
          "Set a low-stock level on fast movers and ScanSell warns you before they run out. The restock list groups items by supplier, so you know what to ask each distributor for. When the order arrives, receive all lines in one stock document, and use stock adjustments for damaged or expired goods.",
          "At night, count the cash drawer, record any pay-ins or pay-outs and close the day with a numbered Z report. Reports show daily sales, best sellers, profit and how much came in by cash versus UPI, and every report exports to CSV or PDF for your CA. Make an encrypted backup and save a copy to Google Drive so your khata and sales history survive a lost phone.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell",
        text: "Download the free billing app from Google Play. No sign-up is needed.",
      },
      {
        title: "Choose India and your language",
        text: "Pick India for ₹, GST and UPI, then choose Hindi, Telugu, Kannada, Tamil or English.",
      },
      {
        title: "Add shop details and products",
        text: "Enter your GSTIN and address, add your UPI QR, and add products by scanning or from a CSV file.",
      },
      {
        title: "Start billing",
        text: "Make bills, keep the khata and close each day with a cash count.",
      },
    ],
    faqs: [
      {
        q: "Is ScanSell a GST billing app for kirana stores?",
        a: "Yes. With India selected, ScanSell calculates GST with CGST and SGST, or IGST, and prints your GSTIN on the bill. It does not generate e-invoices (IRN). Confirm your GST obligations with your CA.",
      },
      {
        q: "Can customers pay by UPI?",
        a: "Yes. QR Pay shows your UPI QR at checkout. ScanSell cannot confirm the payment itself, so check your UPI app before completing the bill.",
      },
      {
        q: "Can I keep an udhaar khata?",
        a: "Yes. Sell on pay later or part payment, record repayments, and see open and overdue balances for each customer.",
      },
      {
        q: "Does the app work in Hindi, Telugu, Kannada or Tamil?",
        a: "Yes. ScanSell is available in हिन्दी, తెలుగు, ಕನ್ನಡ, தமிழ் and English.",
      },
      {
        q: "Do I need internet to make bills?",
        a: "No. Billing, stock and reports all work offline. Internet is only used for optional Google sign-in and Google Sheets import.",
      },
      {
        q: "Is the kirana billing app free?",
        a: "Yes, to start. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no ads. An optional ScanSell Pro plan, bought in the app as a monthly or yearly subscription or a one-time Lifetime purchase, adds full reports, end-of-day closing, product imports, exports, encrypted backups, barcode labels and receipt branding.",
      },
    ],
    related: [
      "/billing-app",
      "/guides/make-a-gst-invoice-on-your-phone",
      "/industries/grocery-store-pos",
      "/receipt-printer-app",
      "/offline-pos",
    ],
  },

  // ---------------------------------------------------------------------------
  // 7. Bakeries
  // ---------------------------------------------------------------------------
  {
    slug: "bakery-pos",
    title: "Bakery POS App with Recipes & Stock",
    description:
      "Free bakery POS for Android. Quick-add counter items, sell by weight, bundle boxes, take cake deposits, record waste and close the day with a cash count.",
    keywords: [
      "bakery pos",
      "pos for bakery",
      "bakery pos app",
      "bakery cash register",
      "bakery billing app",
      "pos for cake shop",
    ],
    eyebrow: "For bakeries",
    h1: "Bakery POS that knows your boxes and recipes",
    intro:
      "ScanSell is a free bakery POS for Android. Sell loaves, slices and boxes at the counter, sell by weight, take deposits on celebration cakes, and see each evening what sold and what is left.",
    highlights: [
      {
        title: "Counter buttons with photos",
        text: "Unlabelled bakes are easy to find with quick-add buttons, colour-coded categories and product photos.",
      },
      {
        title: "Boxes and meal deals",
        text: "A box of six or a coffee-and-pastry deal can be a bundle that deducts each item from stock.",
      },
      {
        title: "Sell by weight",
        text: "Cookies, pick-and-mix or bread by weight use kg or g units.",
      },
      {
        title: "Deposits on custom cakes",
        text: "Take part payment when the order is placed and collect the balance on pickup.",
      },
      {
        title: "Waste recorded properly",
        text: "Log unsold items as a stock adjustment with a reason, so profit reports stay honest.",
      },
      {
        title: "Labels for packaged bakes",
        text: "Print barcode labels and price tags for bagged or boxed products.",
      },
    ],
    sections: [
      {
        heading: "A bakery POS for the morning counter",
        body: [
          "Almost nothing on a bakery counter has a barcode, and the queue arrives all at once. ScanSell gives each loaf, slice and pastry a quick-add button with a colour-coded category and an optional photo, so whoever is serving finds the sourdough without hunting. Specials and one-offs go through Quick Sale, and a customer who is still choosing can have their sale held while you serve the next person.",
          "Items sold by weight, such as cookies, pick-and-mix or bread cut to order, use kg or g units: weigh them, type the weight and ScanSell prices the line. Sizes like small and large cakes can be variants of one product. Payment is cash with automatic change, card through your own terminal, or a split between the two.",
        ],
      },
      {
        heading: "Boxes, bundles and celebration cakes",
        body: [
          "Bakeries sell a lot in combinations: a box of six cupcakes, a sandwich with a drink, a family loaf deal. In ScanSell, each of these can be a bundle (assembly) whose sale deducts its components from stock. A box of six cupcakes takes six cupcakes out of stock, so the numbers on screen match what is left in the cabinet.",
          "For custom and celebration cakes, take a deposit as a part-paid sale against the customer. The customer ledger keeps the balance, and you collect the rest on pickup day. Receipts can be printed on a Bluetooth thermal printer or sent as a PDF, so the customer has proof of their deposit.",
        ],
      },
      {
        heading: "Closing time, waste and planning tomorrow's bake",
        body: [
          "At close, record what did not sell as a stock adjustment with a reason such as waste or donated. That keeps your profit report realistic instead of showing stock that went in the bin. Count the till, record pay-ins and pay-outs, and close the day with a numbered Z report.",
          "The best sellers report by day and week shows what to bake more of and what to cut back on. For bagged or boxed products, print barcode labels and price tags as PDFs on sticker sheets or label rolls. Note that ScanSell prints barcodes, names and prices; it is not a tool for ingredient or allergen labels, so follow your local food labelling rules for those.",
        ],
      },
    ],
    steps: [
      {
        title: "Install from Google Play",
        text: "ScanSell is free on Android phones and tablets, with no sign-up.",
      },
      {
        title: "Add your bakes",
        text: "Create products with photos, prices and categories, and set up boxes and deals as bundles.",
      },
      {
        title: "Set your units",
        text: "Use each for loaves and slices, and kg or g for anything sold by weight.",
      },
      {
        title: "Sell and close",
        text: "Serve the queue, record waste at close and save the day's Z report.",
      },
    ],
    faqs: [
      {
        q: "Can I take a deposit for a custom cake?",
        a: "Yes. Record a part-paid sale against the customer, and collect the remaining balance when they pick up the cake.",
      },
      {
        q: "Can I sell items by weight?",
        a: "Yes. Products can use kg or g units, so you can enter the weight at checkout.",
      },
      {
        q: "Can a box of six be one item?",
        a: "Yes. Set it up as a bundle. Each sale deducts the six items it contains from stock.",
      },
      {
        q: "Can I print labels for packaged bakes?",
        a: "Yes, barcode labels and price tags. ScanSell does not print ingredient or allergen labels.",
      },
      {
        q: "Does the bakery POS work offline?",
        a: "Yes. All sales and stock are saved on the device, so the counter keeps working without internet.",
      },
    ],
    related: [
      "/industries/cafe-pos",
      "/barcode-label-maker",
      "/inventory-management-app",
      "/cash-register-app",
      "/guides/inventory-management-for-small-shops",
    ],
  },

  // ---------------------------------------------------------------------------
  // 8. Boutiques, clothing stores and gift shops
  // ---------------------------------------------------------------------------
  {
    slug: "boutique-pos",
    title: "Boutique & Clothing Store POS App",
    description:
      "Free boutique and clothing store POS. Sell sizes and colours, print barcode tags, keep customer purchase history and track stock on your Android phone.",
    keywords: [
      "boutique pos",
      "clothing store pos",
      "gift shop pos",
      "pos for boutique",
      "clothing boutique pos app",
      "apparel pos",
    ],
    eyebrow: "For boutiques and gift shops",
    h1: "Boutique POS for clothing stores and gift shops",
    intro:
      "Sell sizes and colours, print your own tags and remember what every regular bought, with ScanSell, a free boutique POS app for Android.",
    highlights: [
      {
        title: "Sizes and colours",
        text: "Products can have variants such as size and colour, so one product page covers the whole range.",
      },
      {
        title: "Print your own tags",
        text: "Batch print barcode labels and price tags for new stock and handmade pieces.",
      },
      {
        title: "Customer history",
        text: "See what a regular bought last season before you recommend something new.",
      },
      {
        title: "Sale-season discounts",
        text: "Apply an item or order discount at checkout, and see the effect on profit in reports.",
      },
      {
        title: "Your brand on receipts",
        text: "Add your logo and a custom footer, such as your returns policy, to every receipt.",
      },
      {
        title: "Clean returns",
        text: "Refunds are saved as new reversal records, so the original sale is never altered.",
      },
    ],
    sections: [
      {
        heading: "A clothing store POS that understands sizes and colours",
        body: [
          "A single dress might come in five sizes and three colours. A clothing store POS has to keep those apart or the stock count is meaningless. In ScanSell, products can have variants such as size and colour, along with an SKU, a photo and several barcodes, so the item you scan at the counter is exactly the one that leaves the shop.",
          "At the till, scan the tag with the phone camera or a USB or Bluetooth barcode scanner, apply a discount for the sale rail, and take cash, card through your own terminal, or a split payment. Send the receipt as a PDF by email or print it on a Bluetooth thermal printer. Your logo and a custom footer, such as your exchange and returns policy, appear on every receipt.",
        ],
      },
      {
        heading: "Tags, labels and a tidy stockroom",
        body: [
          "New season deliveries rarely arrive ready to sell. Receive the delivery as one stock document, then batch print barcode labels and price tags for every line as a PDF for A4 or Letter sticker sheets or label rolls. Gift shops selling handmade cards, candles or jewellery from local makers can label pieces that never had a barcode.",
          "Low-stock alerts flag best sellers before a size runs out, and the restock list groups what you need by supplier. Run a stocktake before the end of season, and adjust stock with a reason when an item is damaged or used for display. Each product's history shows every sale, delivery and adjustment.",
        ],
        bullets: [
          "Barcode labels, QR labels and shelf price tags",
          "CSV import for the whole range, with a preview",
          "Stocktake and stock adjustment with reasons",
        ],
      },
      {
        heading: "Know your regulars at the boutique",
        body: [
          "Boutiques and gift shops depend on returning customers. ScanSell keeps a customer list with customer types and full purchase history, so you can see what someone bought before and suggest the matching piece. Price lists let trade or regular customers get their own prices, and store credit or a tab covers customers who settle up later.",
          "Reports show sales by day, week and month, best sellers, profit after discounts and how customers paid, all exportable to CSV or PDF. Use them to decide what to reorder, what to mark down and which lines to drop next season. Your data stays on your device, protected by an optional PIN or fingerprint lock and encrypted backup files.",
        ],
      },
    ],
    steps: [
      {
        title: "Get ScanSell on Google Play",
        text: "Install the free app on your Android phone or tablet. No sign-up needed.",
      },
      {
        title: "Add your range",
        text: "Create products with sizes and colours, or import them from a CSV file or Google Sheet.",
      },
      {
        title: "Tag your stock",
        text: "Print barcode labels and price tags for anything without a code.",
      },
      {
        title: "Open the doors",
        text: "Scan, sell and close each day with a cash count and a Z report.",
      },
    ],
    faqs: [
      {
        q: "Can I track stock by size and colour?",
        a: "Yes. Products can have variants such as size and colour.",
      },
      {
        q: "Can I print my own price tags?",
        a: "Yes. Batch print barcode labels and shelf price tags as PDFs for sticker sheets or label rolls.",
      },
      {
        q: "Can I add my returns policy to receipts?",
        a: "Yes. Add a custom footer and your logo to every receipt.",
      },
      {
        q: "How are refunds handled?",
        a: "Refunds and voids are saved as new reversal records, so the original sale stays unchanged and your reports add up.",
      },
      {
        q: "Can I see what a customer bought before?",
        a: "Yes. Every customer has a purchase history in ScanSell.",
      },
      {
        q: "Does it connect to my online store?",
        a: "No. ScanSell is an in-store POS and does not integrate with online stores.",
      },
    ],
    related: [
      "/barcode-label-maker",
      "/industries/retail-store-pos",
      "/inventory-management-app",
      "/barcode-scanner-pos",
      "/guides/inventory-management-for-small-shops",
    ],
  },
];

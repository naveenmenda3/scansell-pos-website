import type { Guide } from "./types";

export const guidesB: Guide[] = [
  {
    slug: "inventory-management-for-small-shops",
    title: "Inventory Management for Small Shops",
    description:
      "Practical inventory management for small business: clean product lists, barcodes, receiving stock, low-stock alerts, stocktakes and stopping shrinkage.",
    keywords: [
      "inventory management for small business",
      "how to track stock in a small shop",
      "stock management tips",
      "small shop inventory",
      "stocktake",
      "low stock alerts",
      "inventory app",
    ],
    h1: "Inventory Management for Small Shops: A Practical Guide",
    excerpt:
      "How to keep track of stock in a small shop without spreadsheets or guesswork: a clean product list, barcodes, receiving, low-stock levels, regular counts and reports that tell you what to reorder.",
    datePublished: "2026-11-11",
    dateModified: "2026-11-11",
    readingMinutes: 7,
    body: [
      {
        type: "p",
        text: "Stock is usually the biggest amount of money a small shop has tied up, and it sits on shelves where you can't see it in a bank statement. Run out of your best seller and you lose sales you never hear about. Over-order a slow line and your cash is stuck in boxes. Lose a few items a week to breakage, expiry or theft and you may not notice until the accounts look wrong at the end of the year.",
      },
      {
        type: "p",
        text: "Good inventory management for a small business doesn't need a warehouse system. It needs a clean product list, a habit of recording what comes in and goes out, sensible reorder points and a regular count. This guide walks through each step, then shows how to do it on your phone with ScanSell POS.",
      },
      { type: "h2", text: "1. Start with a clean product list" },
      {
        type: "p",
        text: "Every stock problem gets harder when the product list is messy. If the same tea is listed three times under slightly different names, sales get split between them and no single entry shows the real stock. Spend an afternoon tidying the list before you do anything else.",
      },
      {
        type: "ul",
        items: [
          "One entry per thing you actually sell. If customers can buy a single can and a six-pack, decide whether those are separate products.",
          "A consistent naming pattern: brand, product, size. “Sunrise Tea 250 g” is easier to find than “tea big”.",
          "The right unit: each, kg, g or litre. Selling loose rice by the kilo and counting it in bags is how stock figures drift.",
          "A cost price as well as a selling price. Without cost prices you can see sales but not profit.",
          "A category and, where it helps, a supplier, so you can filter and reorder quickly.",
        ],
      },
      {
        type: "tip",
        title: "Use variants for sizes and colours",
        text: "If you sell the same T-shirt in four sizes and three colours, set it up as one product with variants instead of twelve separate products. Stock is still tracked per size and colour, but the list stays short and easy to search.",
      },
      { type: "h2", text: "2. Give every product a barcode or SKU" },
      {
        type: "p",
        text: "Typing or tapping product names at the till is slow and error-prone. Most packaged goods already carry a manufacturer barcode, so scanning it at checkout records exactly which item left the shop. For things you make, repack or buy loose, give each one a short SKU (your own stock code) and print a barcode label for it.",
      },
      {
        type: "p",
        text: "Suppliers sometimes change packaging and the barcode changes with it. Rather than creating a duplicate product, add the new barcode to the existing one. A product can have several barcodes, and any of them will ring up the same item and reduce the same stock.",
      },
      { type: "h2", text: "3. Record stock when it arrives, not when you remember" },
      {
        type: "p",
        text: "The most common reason stock figures are wrong is that deliveries go on the shelf and never get entered. Make receiving a fixed routine:",
      },
      {
        type: "ol",
        items: [
          "Check the delivery against the supplier's invoice before the driver leaves. Note anything missing or damaged.",
          "Record the quantities received for every line in one go, ideally by scanning each item.",
          "Update the cost price if it has changed, so your profit figures stay honest.",
          "Only then put the stock on the shelf.",
        ],
      },
      { type: "h2", text: "4. Set low-stock levels that match how fast things sell" },
      {
        type: "p",
        text: "A low-stock level (or reorder point) is the quantity at which you want a reminder to buy more. A simple way to set it: take how many you sell on an average day, multiply by the number of days it takes to get more, and add a small buffer for busy days.",
      },
      {
        type: "p",
        text: "For example, if you sell about 6 loaves of a bread a day, your supplier delivers in 2 days, and Saturdays are twice as busy, a level of around 18 gives you room. For something that sells two a week and arrives the next day, a level of 2 is plenty. Revisit the levels every couple of months: seasons, prices and customers change.",
      },
      {
        type: "ul",
        items: [
          "Set levels for your top sellers first. They matter most and they're the ones you can't afford to run out of.",
          "Set a reorder quantity too, so the restock list tells you how much to buy, not just what.",
          "Don't set levels for one-off or seasonal items you won't reorder.",
        ],
      },
      { type: "h2", text: "5. Count regularly: full stocktakes and spot checks" },
      {
        type: "p",
        text: "Even with careful records, real stock and recorded stock drift apart. A stocktake (a physical count) resets the numbers to reality. Most small shops do a full count every month or quarter, plus quick spot checks of a few high-value or fast-moving lines every week.",
      },
      {
        type: "ul",
        items: [
          "Count when the shop is closed or quiet, so sales don't change the numbers while you count.",
          "Go shelf by shelf, not product by product. It's faster and you're less likely to skip things.",
          "Scan items as you count rather than searching for them by name.",
          "Review the differences before you accept them. A difference of 100 usually means a typing mistake, not theft.",
        ],
      },
      { type: "h2", text: "6. Find and reduce shrinkage" },
      {
        type: "p",
        text: "Shrinkage is stock you paid for but never sold: breakage, expired goods, theft, items you took for your own use, and plain recording mistakes. You can't fix what you can't see, so every time stock leaves the shop without a sale, record it with a reason.",
      },
      {
        type: "p",
        text: "After a few months the reasons tell a story. Lots of “Expired” on dairy means you're ordering too much or rotating stock badly. Repeated “Theft or loss” on small, expensive items suggests moving them behind the counter. Differences that only appear after a stocktake, with no recorded reason, usually point to deliveries or sales that weren't entered.",
      },
      { type: "h2", text: "7. Read your reports to buy smarter" },
      {
        type: "p",
        text: "Once sales and stock are recorded properly, your reports become a buying guide. Best sellers show what deserves more shelf space and a higher low-stock level. Products that rarely sell are tying up cash and could be discounted to clear. Gross profit shows which lines actually make you money: a fast seller with a thin margin may earn less than a slower item with a healthy one. Profit only works if your products have cost prices, which is one more reason to keep them up to date.",
      },
      { type: "h2", text: "How to do all of this in ScanSell POS" },
      {
        type: "p",
        text: "ScanSell POS is a free point of sale app for Android that tracks stock as you sell. Everything below works offline on your phone or tablet, with no sign-up.",
      },
      { type: "h3", text: "Build your product list" },
      {
        type: "p",
        text: "Add products with a photo, SKU, one or more barcodes, a unit, a category, a cost price and a selling price. Use variants for sizes and colours, and bundles or recipes when one sale should take stock from several components. If your list already lives in a spreadsheet, import it from a CSV file: ScanSell gives you a sample file and shows a preview before anything is saved. You can also import from a shared Google Sheets link (this step needs internet).",
      },
      { type: "h3", text: "Receive deliveries" },
      {
        type: "p",
        text: "Open Receive stock and create one document for the whole delivery. Scan each item with the phone camera or a Bluetooth or USB barcode scanner, enter the quantities, and save. Stock goes up for every line at once and the movement is recorded with the reason “Received”.",
      },
      { type: "h3", text: "Set low-stock alerts and use the restock list" },
      {
        type: "p",
        text: "On each product, fill in “Low-stock alert at”, a reorder quantity and the supplier. Turn on low-stock alerts to get a notification when a product reaches its level. The Restock list then groups everything that's running low by supplier, so ordering is one list per wholesaler instead of a walk round the shop.",
      },
      { type: "h3", text: "Run a stocktake" },
      {
        type: "p",
        text: "Start a new stocktake, scan and count shelf by shelf, then review the differences before you apply them. Products you didn't count are left alone.",
      },
      { type: "h3", text: "Record losses with a reason" },
      {
        type: "p",
        text: "Use a stock adjustment whenever stock leaves without a sale and pick a reason such as Damaged, Expired, Theft or loss, or Own use. Stock history shows every movement for a product, so you can always see why a number changed.",
      },
      { type: "h3", text: "Check your reports" },
      {
        type: "p",
        text: "Reports show sales by day, week or month, best sellers and gross profit, and you can export them to CSV or PDF for your accountant.",
      },
      {
        type: "tip",
        title: "Back up your stock data",
        text: "Your data is stored on the device. Make an encrypted backup file regularly and save it somewhere safe, such as Google Drive, using the phone's file picker. You can restore it on a new phone if yours is lost or broken.",
      },
      { type: "h2", text: "A simple weekly routine" },
      {
        type: "ol",
        items: [
          "Every delivery: receive it in the app before it goes on the shelf.",
          "Every day: scan everything you sell, and record breakages or expired items as they happen.",
          "Once a week: check the restock list and place your orders; spot-check five to ten fast-moving or valuable lines.",
          "Once a month: look at best sellers, slow movers and gross profit; adjust low-stock levels.",
          "Once a month or quarter: do a full stocktake and investigate any large differences.",
        ],
      },
      { type: "h2", text: "Summary" },
      {
        type: "p",
        text: "Small-shop inventory comes down to a few habits: one clean entry per product, a barcode on everything, receiving every delivery, sensible low-stock levels, regular counts and a reason for every loss. Do those consistently and your stock figures become something you can trust, so you reorder the right things at the right time and see where money is leaking. A phone with a POS app that tracks stock as you sell makes most of it automatic.",
      },
    ],
    faqs: [
      {
        q: "How often should a small shop do a stocktake?",
        a: "Most small shops do a full stocktake once a month or once a quarter, plus quick weekly spot checks of fast-moving or high-value products. Shops with perishable goods often count those lines more often.",
      },
      {
        q: "What is a good low-stock level?",
        a: "Multiply how many you sell on an average day by the number of days it takes to get more, then add a buffer for busy days. Review the levels every couple of months as sales change.",
      },
      {
        q: "Can I track stock on my phone without buying a barcode scanner?",
        a: "Yes. ScanSell POS scans barcodes and QR codes with the phone camera, including a continuous mode for counting. If you scan a lot, you can also connect a Bluetooth or USB barcode scanner.",
      },
      {
        q: "Can I import my existing product list?",
        a: "Yes. ScanSell POS imports products from a CSV file, with a sample file to start from and a preview before anything is saved. It can also import from a shared Google Sheets link, which needs an internet connection.",
      },
      {
        q: "Does inventory tracking work without internet?",
        a: "Yes. Sales, stock levels, receiving, stocktakes and reports all work offline. The data is stored on your phone or tablet, so make regular encrypted backups.",
      },
    ],
    related: [
      "/inventory-management-app",
      "/barcode-scanner-pos",
      "/barcode-label-maker",
      "/industries/grocery-store-pos",
      "/guides/how-to-choose-a-pos-system",
      "/offline-pos",
    ],
  },
  {
    slug: "print-receipts-from-android-bluetooth-printer",
    title: "Print Receipts from Android via Bluetooth",
    description:
      "How to print receipts from an Android phone on a 58 mm or 80 mm Bluetooth thermal printer: choosing a printer, pairing, set-up and troubleshooting.",
    keywords: [
      "how to print receipts from android",
      "bluetooth thermal printer setup",
      "58mm receipt printer android",
      "80mm receipt printer",
      "esc/pos printer android",
      "bluetooth receipt printer",
      "receipt printer app",
    ],
    h1: "How to Print Receipts from Android on a Bluetooth Thermal Printer",
    excerpt:
      "Everything you need to print receipts from an Android phone: choosing a 58 mm or 80 mm ESC/POS printer, buying paper, pairing over Bluetooth, setting up ScanSell POS and fixing common problems.",
    datePublished: "2026-11-11",
    dateModified: "2026-11-11",
    readingMinutes: 6,
    body: [
      {
        type: "p",
        text: "A small Bluetooth thermal printer and an Android phone are all you need to hand customers a proper printed receipt. There's no computer, no cables and no ink: thermal printers use heat-sensitive paper, so the only thing you ever buy again is paper rolls. This guide covers choosing a printer, pairing it, setting it up in ScanSell POS and fixing the problems people most often run into.",
      },
      { type: "h2", text: "What you need" },
      {
        type: "ul",
        items: [
          "An Android phone or tablet with Bluetooth.",
          "A Bluetooth thermal receipt printer that supports ESC/POS commands.",
          "Thermal paper rolls in the width your printer takes (58 mm or 80 mm).",
          "A POS app that can print to it, such as ScanSell POS.",
        ],
      },
      { type: "h2", text: "Choosing a Bluetooth receipt printer" },
      { type: "h3", text: "Make sure it supports ESC/POS" },
      {
        type: "p",
        text: "ESC/POS is the command language most receipt printers understand. It's how a POS app tells the printer to print text, make a line bold, print a logo or cut the paper. ScanSell POS prints using standard ESC/POS commands, so look for “ESC/POS” in the printer's specifications. If the listing doesn't say, ask the seller before you buy. Avoid printers that can only print through their maker's own app.",
      },
      { type: "h3", text: "58 mm or 80 mm?" },
      {
        type: "p",
        text: "The width is the paper roll width, and it decides how much fits on each line. A 58 mm printer typically fits around 32 characters per line; an 80 mm printer fits around 42 to 48.",
      },
      {
        type: "ul",
        items: [
          "58 mm: small, light and often battery powered. Good for market stalls, food trucks, delivery and anywhere you move around. Receipts are narrow but perfectly readable.",
          "80 mm: wider receipts that look like a supermarket's, with more room for item names, tax lines and your logo. Better for a fixed counter, and many models have an automatic paper cutter.",
        ],
      },
      { type: "h3", text: "Bluetooth that pairs with Android" },
      {
        type: "p",
        text: "ScanSell POS shows the printers that are paired in your phone's Bluetooth settings. Most Bluetooth receipt printers pair there like headphones do. If a printer never appears in Android's Bluetooth settings and only works inside its maker's app, it won't appear in ScanSell either.",
      },
      { type: "h3", text: "Battery, charging and build" },
      {
        type: "p",
        text: "For mobile selling, check the battery life in receipts per charge, how it charges (a USB cable you already carry is handy) and whether there's a belt clip or case. For a counter, a mains-powered printer with a cutter saves tearing paper all day.",
      },
      {
        type: "tip",
        title: "Test before your first busy day",
        text: "ScanSell's printing uses standard ESC/POS commands and is tested in software, but every printer model behaves a little differently. Confirm ESC/POS support with the seller, and print a test page and a few real receipts before you rely on it at a busy market or opening day.",
      },
      { type: "h2", text: "Thermal paper rolls" },
      {
        type: "p",
        text: "Buy rolls that match your printer's width and maximum roll diameter (the printer's manual lists both). Thermal paper only prints on one side, usually the outer, shinier face. If you load it the wrong way round, the printer feeds blank paper. Store rolls somewhere cool and out of sunlight: heat and light make thermal paper fade or darken. Printed receipts also fade over months, so if you or your customers need long-term records, keep a PDF copy too.",
      },
      { type: "h2", text: "Step 1: Pair the printer with your phone" },
      {
        type: "ol",
        items: [
          "Charge the printer and load a paper roll.",
          "Turn it on. Many printers print a self-test page if you hold the feed button while switching on; it usually shows the printer's Bluetooth name.",
          "On your Android phone, open Settings, then Bluetooth (on some phones it's under Connected devices), and tap Pair new device.",
          "Pick the printer's name from the list. If it asks for a PIN, try the one in the manual; 0000 and 1234 are common defaults.",
          "Wait until it shows as paired. You don't need to connect it here; the app connects when it prints.",
        ],
      },
      { type: "h2", text: "Step 2: Set up the printer in ScanSell POS" },
      {
        type: "ol",
        items: [
          "Open ScanSell POS and go to Settings, then Printers and scanners, then Printers.",
          "Under Receipt printer, tap to choose a printer. ScanSell lists the printers paired with your phone; pick yours.",
          "Set the Paper width to 58 mm or 80 mm to match your rolls.",
          "Leave the Character set on its default for now (you'll only change it if symbols print wrongly).",
          "Tap Print test page. If the page comes out cleanly, you're ready.",
          "Optional: turn on Print after each sale so a receipt prints automatically as soon as a sale is saved.",
        ],
      },
      {
        type: "p",
        text: "When a receipt goes to the printer, ScanSell confirms it was sent. The app can't see the paper, so glance at the printer the first few times to make sure everything came out.",
      },
      { type: "h2", text: "Step 3: Make the receipt yours" },
      {
        type: "p",
        text: "In Receipt settings you can add your shop logo and a custom footer, such as your opening hours, returns policy or a thank-you line. Your business details and tax number (VAT number, GSTIN, ABN and so on) come from your shop information, and you can add a payment QR and a barcode to receipts. Use Preview receipt to see a sample sale with your current settings. Printers use their own built-in fonts, so the paper version will look slightly different from the preview.",
      },
      { type: "h2", text: "Troubleshooting common problems" },
      { type: "h3", text: "The printer doesn't appear in the list" },
      {
        type: "p",
        text: "ScanSell only lists paired printers. Make sure the printer is switched on and paired in Android's Bluetooth settings first, then open the printer list again. If it still isn't there, check that the printer isn't connected to another phone or tablet.",
      },
      { type: "h3", text: "“Couldn't connect” or the receipt didn't arrive" },
      {
        type: "ul",
        items: [
          "Check the printer is on, has paper and is within a few metres of the phone.",
          "Most Bluetooth printers talk to one device at a time. Disconnect it from any other phone.",
          "Turn the printer off and on again, then retry.",
          "If it keeps failing, unpair the printer in Android's Bluetooth settings, pair it again, and choose it again in ScanSell.",
        ],
      },
      { type: "h3", text: "€, £ or accented letters print as strange characters" },
      {
        type: "p",
        text: "This is a code page mismatch: the printer is reading the characters from a different table than the app is sending. In ScanSell's printer settings, change the Character set (for example between CP858 and Windows-1252) and print the test page again until the symbols look right. Receipts in Indian scripts such as Hindi, Telugu, Kannada or Tamil, or with symbols such as ₹, are printed as an image instead. That's a little slower but shows every character correctly.",
      },
      { type: "h3", text: "Faded, patchy or blank receipts" },
      {
        type: "ul",
        items: [
          "Blank paper usually means the roll is in upside down. Flip it so the coated side faces the print head.",
          "Make sure you're using thermal paper, not plain till roll.",
          "Faded print often means a low battery. Charge the printer fully.",
          "Some printers have their own darkness or density setting; check the manual.",
        ],
      },
      { type: "h3", text: "Text is cut off or wraps strangely" },
      {
        type: "p",
        text: "The paper width setting doesn't match the printer. Set Paper width to 58 mm or 80 mm to match the roll, then print a test page.",
      },
      { type: "h3", text: "Printing stops or the printer disconnects" },
      {
        type: "p",
        text: "Low batteries, distance and printers that go to sleep after a few minutes are the usual causes. Keep the printer charged and close to the phone, and check whether the manual describes an auto-off setting. Reprint the receipt from the sale if one was cut short.",
      },
      { type: "h2", text: "No printer yet? Share receipts instead" },
      {
        type: "p",
        text: "You don't need a printer to start selling. ScanSell POS can share any receipt as a PDF by email, WhatsApp or another messaging app, and you can reprint it later once a printer is set up. Many customers are happy with a digital receipt, and it saves paper.",
      },
      { type: "h2", text: "Summary" },
      {
        type: "p",
        text: "Pick an ESC/POS Bluetooth thermal printer in the width that suits how you sell: 58 mm if you move around, 80 mm for a counter. Pair it in Android's Bluetooth settings, choose it in ScanSell under Printers, set the paper width and print a test page. Add your logo and footer, and if symbols come out wrong, change the character set. Printing works over Bluetooth with no internet, so your receipts keep printing wherever you trade.",
      },
    ],
    faqs: [
      {
        q: "Can I print receipts from an Android phone without a computer?",
        a: "Yes. Pair a Bluetooth thermal receipt printer with your phone, choose it in a POS app such as ScanSell POS, and receipts print straight from the phone. No computer or cables are needed.",
      },
      {
        q: "Should I buy a 58 mm or an 80 mm receipt printer?",
        a: "58 mm printers are smaller and often battery powered, which suits stalls, food trucks and mobile selling. 80 mm printers give wider receipts with more room per line and often have a cutter, which suits a fixed counter. ScanSell POS supports both.",
      },
      {
        q: "Why do €, £ or accented letters print as the wrong symbols?",
        a: "The printer is using a different character set (code page) from the one the app is sending. In ScanSell's printer settings, change the Character set, for example between CP858 and Windows-1252, and print a test page to check.",
      },
      {
        q: "Can I print receipts in Hindi, Telugu, Kannada or Tamil?",
        a: "Yes. ScanSell POS prints receipts in Indian scripts, and with symbols such as ₹, as an image so every character shows correctly. Image printing is a little slower than plain text.",
      },
      {
        q: "Do I need internet to print receipts?",
        a: "No. Printing uses Bluetooth between the phone and the printer, so it works offline, like the rest of ScanSell POS.",
      },
    ],
    related: [
      "/receipt-printer-app",
      "/pos-app-for-android",
      "/offline-pos",
      "/industries/market-stall-pos",
      "/guides/set-up-a-till-for-a-market-stall",
      "/features",
    ],
  },
];

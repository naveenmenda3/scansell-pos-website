import type { LandingPage } from "./types";

/**
 * Industry landing pages, set B, rendered at /industries/[slug].
 * Every claim must match CONTENT_GUIDE.md §1. Nothing from §2.
 */
export const industriesB: LandingPage[] = [
  // ---------------------------------------------------------------------------
  // 1. Florists
  // ---------------------------------------------------------------------------
  {
    slug: "florist-pos",
    title: "Florist POS App – Free, Works Offline",
    description:
      "Free florist POS app for Android. Sell stems, bunches and bouquets, track fresh stock, write off wilted flowers and print receipts from your phone.",
    keywords: [
      "florist pos",
      "pos for florists",
      "flower shop pos",
      "florist pos app",
      "flower shop cash register",
      "florist inventory app",
    ],
    eyebrow: "For florists",
    h1: "Free POS app for florists and flower shops",
    intro:
      "ScanSell POS is a free florist POS app for Android. Sell stems, bunches and ready-made bouquets, keep an honest count of fresh stock and take payment at the counter or at a wedding fair stand.",
    highlights: [
      {
        title: "Stems, bunches and bouquets",
        text: "Sell roses by the stem, eucalyptus by the bunch and a hand-tied bouquet as one item. Set the unit that matches how you sell.",
      },
      {
        title: "Write off wilted stock",
        text: "Record a stock adjustment with a reason such as wilted or damaged, so the numbers match the bucket and your loss is visible.",
      },
      {
        title: "Quick Sale for custom work",
        text: "A one-off arrangement for a customer's budget has no barcode. Type a price and a name in Quick Sale and move on.",
      },
      {
        title: "Receive the market delivery",
        text: "Book in the morning's wholesale order as one receive-stock document with many lines instead of editing every item.",
      },
      {
        title: "Hold a sale while you wrap",
        text: "Park the sale while you finish tying the bouquet, serve the next customer, then resume. The free plan keeps one parked sale.",
      },
      {
        title: "Works with no signal",
        text: "Sales and stock live on your phone, so a church hall or a field stand with poor coverage does not stop you.",
      },
    ],
    sections: [
      {
        heading: "A flower shop POS built around fresh stock",
        body: [
          "Flowers are not like tins on a shelf. A bucket of tulips is worth full price on Monday and half that by Friday, and some of it never sells at all. A florist POS has to cope with that. In ScanSell you create each stem type as a product with its own price, a category such as roses, foliage or potted plants, and an optional photo so a Saturday helper picks the right variety from the grid.",
          "Counts matter because the buckets are never counted by hand mid-rush. Each sale takes stems out of stock automatically, and a low-stock level tells you when the red roses are nearly gone, well before Valentine's Day customers find an empty bucket. The restock list groups what you are short of by supplier, so your wholesale order is a list on the screen, not a guess.",
        ],
      },
      {
        heading: "Bouquets, add-ons and florist point of sale checkout",
        body: [
          "Most of your day is simple: a bunch of seasonal stems, a plant, a card. Use the product search or tap a quick-add button for your top sellers. Cards, ribbon, vases and chocolates usually carry a barcode, so scan them with the phone camera or a Bluetooth scanner and they land on the same sale as the flowers.",
          "A hand-tied bouquet is where it gets interesting. With ScanSell Pro you can set up a bouquet as a bundle or recipe: ten stems of one variety, five of another, wrap and ribbon. When you sell the bouquet, those components come out of stock automatically. Without Pro, sell the bouquet through Quick Sale or as a normal item and use a stock adjustment for the stems you used. For bespoke pieces, funeral tributes or a table arrangement priced to a customer's budget, Quick Sale is the right tool: type the name, type the price, add the payment.",
          "Payments are recorded as cash, card, bank transfer or split. ScanSell records the method; the card payment itself runs on your own card terminal.",
        ],
        bullets: [
          "Pay later or part-paid sales for deposits on event orders",
          "Receipts printed on a 58 mm or 80 mm Bluetooth thermal printer",
          "PDF receipts by email or WhatsApp, handy when you are buying for someone else",
        ],
      },
      {
        heading: "Seasonal peaks, wedding fairs and counting up",
        body: [
          "Valentine's Day, Mother's Day and Christmas can be most of a florist's year compressed into a few days. Hold a few buttons for your peak lines, keep the screen simple and let a helper ring up while you wrap. Reports show daily, weekly and monthly sales and best sellers, so next year's order is built from last year's numbers rather than memory.",
          "If you take a stand at a wedding fair or a farmers market, ScanSell works offline and you only need the phone you already own. Back up your data to an encrypted file with Pro and keep a copy on Google Drive. Restoring a backup on a new phone is always free.",
          "Sales tax, VAT or GST can be set to match your country, with prices tax-inclusive or exclusive. Rules differ, so check current rates with your accountant.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell from Google Play",
        text: "Download the free app and pick your country. No sign-up is needed to start selling.",
      },
      {
        title: "Add your stems and extras",
        text: "Create products with prices, units and categories. Import a CSV or Google Sheet if you already have a stock list.",
      },
      {
        title: "Book in your first delivery",
        text: "Use receive stock to add the wholesale order, so counts start right.",
      },
      {
        title: "Sell and write off honestly",
        text: "Ring up sales, and log wilted stems as a stock adjustment at the end of each day.",
      },
    ],
    faqs: [
      {
        q: "Can I sell flowers by the stem and by the bunch?",
        a: "Yes. Each product has a unit and a price, so you can sell the same variety as single stems or as a bunch by creating two products or setting the unit that suits you.",
      },
      {
        q: "How do I record flowers that wilt before they sell?",
        a: "Use a stock adjustment with a reason such as wilted or damaged. It lowers the count and stays in the item's movement history.",
      },
      {
        q: "Can ScanSell work out what is in a bouquet?",
        a: "With ScanSell Pro you can set up a bouquet as a bundle or recipe, and each sale deducts its components from stock. Without Pro, sell it as a normal item or through Quick Sale.",
      },
      {
        q: "Does it take deposits for wedding or event orders?",
        a: "You can record a part-paid sale and settle the rest later. ScanSell has no order-booking or delivery-scheduling module, so keep the event details in your own diary.",
      },
      {
        q: "Does ScanSell process card payments?",
        a: "No. It records the payment method. The card is taken on your own terminal, then you mark the sale as paid by card.",
      },
    ],
    related: [
      "/industries/market-stall-pos",
      "/industries/farmers-market-pos",
      "/industries/boutique-pos",
      "/inventory-management-app",
      "/receipt-printer-app",
      "/free-pos-app",
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Pet stores
  // ---------------------------------------------------------------------------
  {
    slug: "pet-store-pos",
    title: "Pet Store POS App – Free for Android",
    description:
      "Free pet store POS app for Android. Sell food by the kilo, scan accessories, track low stock on bulk bags and print receipts on a Bluetooth printer.",
    keywords: [
      "pet store pos",
      "pet shop pos",
      "pos for pet stores",
      "pet shop billing software",
      "pet supply store pos",
      "pet food inventory app",
    ],
    eyebrow: "For pet shops",
    h1: "Free pet store POS app for food, supplies and accessories",
    intro:
      "ScanSell POS is a free pet shop POS app for Android. Scan bagged food and toys, weigh out loose seed by the kilo, keep an eye on stock for regulars and give every customer a receipt.",
    highlights: [
      {
        title: "Loose food sold by weight",
        text: "Set the unit to kg or g and enter the weight at the counter for birdseed, rabbit mix or scoop-your-own treats.",
      },
      {
        title: "Scan bagged food and toys",
        text: "Barcoded items scan with the phone camera or a Bluetooth scanner. Several barcodes can point to one product.",
      },
      {
        title: "Variants for sizes",
        text: "With Pro, set a collar or a coat as size variants, or a dry food as 2 kg, 7 kg and 15 kg bags, under one product.",
      },
      {
        title: "Low-stock alerts on staples",
        text: "Know when the 15 kg bag of the food everyone buys is nearly gone, and see it on a restock list by supplier.",
      },
      {
        title: "Store credit for regulars",
        text: "Keep a tab for the farm customer or the breeder who pays monthly, and record repayments as they come in.",
      },
      {
        title: "Offline, on your phone",
        text: "Selling, stock and receipts work with no internet. Data is stored on the device.",
      },
    ],
    sections: [
      {
        heading: "Pet shop billing that handles bags, scoops and one-offs",
        body: [
          "A pet shop sells three kinds of thing at once. There are packaged goods with barcodes: tinned food, litter, chews, leads. There are loose goods by weight: wild bird seed, hay, scoop-and-weigh mixes. And there are odds and ends that never had a barcode, such as a rescue's hand-made bed or a single goldfish. ScanSell covers all three without making you switch screens.",
          "Packaged items go through the camera scanner or a Bluetooth or USB scanner in keyboard mode. Loose goods use a unit of kg or g, so you key in the weight on the scale and the price follows. Anything without a barcode goes through Quick Sale. Because the free plan holds up to 100 products, a small pet shop can load its main lines and start the same day. Larger ranges and CSV import need Pro.",
        ],
      },
      {
        heading: "Stock for pet food, litter and heavy bags",
        body: [
          "The stock problems in a pet shop are about volume and loyalty. If a customer drives twenty minutes for their dog's prescription-style diet and you are out, you may lose them. Set a low-stock level on the lines people buy every month and ScanSell flags them before the shelf is empty. The restock list groups items by supplier, which turns a Friday order into a quick read of one screen.",
          "When a pallet or a few cases arrive, use receive stock to book in many lines in one go. If a bag splits or a tin is dented, record a stock adjustment with a reason so the count stays true. A full movement history shows what came in, what sold and what was written off, which is useful when a supplier credit is due.",
        ],
        bullets: [
          "Categories with colours: dog, cat, small pets, birds, aquatics",
          "Several barcodes per product for different pack sizes from the same supplier",
          "Prices tax-inclusive or tax-exclusive, set to your country",
        ],
      },
      {
        heading: "Regular customers, tabs and receipts",
        body: [
          "Pet shops live on repeat custom. Add regular customers to the customer list and review their purchase history when they ask what they bought last time. For farm, kennel or breeder accounts that settle monthly, use store credit: the sale goes on their tab, and you record each repayment. The free plan allows five open store-credit accounts, and Pro removes that cap. With Pro you can also set a trade price list for a business customer.",
          "Receipts print on a 58 mm or 80 mm Bluetooth thermal printer, or go out as a PDF over WhatsApp or email. If a customer brings back an unopened item, record a refund. It is saved as a reversal record, so your history stays intact. Rules on returns for live animals and medicines vary by country and are your responsibility, so check them locally.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell and choose your country",
        text: "The country sets currency, tax and receipt size. No sign-up is needed.",
      },
      {
        title: "Add your range",
        text: "Scan barcodes to create products, set loose goods to kg or g, and group everything in colour-coded categories.",
      },
      {
        title: "Set low-stock levels",
        text: "Start with the food and litter that customers buy every few weeks.",
      },
      {
        title: "Sell and review",
        text: "Check best sellers each week and use them to plan your next supplier order.",
      },
    ],
    faqs: [
      {
        q: "Can I sell birdseed or loose food by weight?",
        a: "Yes. Set the product's unit to kg or g and enter the weight when you add it to the sale. ScanSell does not read a scale directly, so type in the weight your scale shows.",
      },
      {
        q: "How do I handle different bag sizes of the same food?",
        a: "With ScanSell Pro, variants let you hold 2 kg, 7 kg and 15 kg bags under one product. On the free plan, create each bag size as its own product.",
      },
      {
        q: "Can I run tabs for regular customers?",
        a: "Yes. Store credit lets you put a sale on a customer's tab and record repayments. The free plan allows five open accounts.",
      },
      {
        q: "Does it track animal sales or microchips?",
        a: "No. ScanSell is a point of sale and stock app for supplies. It has no livestock records, microchip details or vet records.",
      },
      {
        q: "Does it work if the shop's Wi-Fi is slow?",
        a: "Yes. Sales, stock and receipts are stored on your device and work offline.",
      },
    ],
    related: [
      "/industries/retail-store-pos",
      "/industries/hardware-store-pos",
      "/barcode-scanner-pos",
      "/inventory-management-app",
      "/free-pos-for-small-business",
      "/countries/united-kingdom",
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Hardware stores
  // ---------------------------------------------------------------------------
  {
    slug: "hardware-store-pos",
    title: "Hardware Store POS App – Free to Start",
    description:
      "Free hardware store POS app for Android. Handle thousands of SKUs, sell screws by weight, keep trade accounts on a tab and print receipts offline.",
    keywords: [
      "hardware store pos",
      "pos for hardware stores",
      "hardware shop billing",
      "hardware store inventory app",
      "building supplies pos",
      "diy store pos",
    ],
    eyebrow: "For hardware stores",
    h1: "Hardware store POS app for SKUs, loose fixings and trade accounts",
    intro:
      "ScanSell POS is a free hardware store POS app for Android. Scan the packaged lines, weigh the loose ones, keep tradesmen on a tab and know what is running low before a builder asks for it.",
    highlights: [
      {
        title: "Loose fixings by weight",
        text: "Sell screws, nails and washers by the kilo or gram. Set the unit once and enter the weight at the counter.",
      },
      {
        title: "Lots of SKUs, several barcodes",
        text: "Give every product a SKU, and attach more than one barcode when the same item arrives with different manufacturer codes.",
      },
      {
        title: "Trade price lists",
        text: "With Pro, give trade customers their own price list so a plumber and a walk-in see different prices.",
      },
      {
        title: "Store credit accounts",
        text: "Put a contractor's purchases on a tab and record payments when the invoice is settled.",
      },
      {
        title: "Receive stock by document",
        text: "Book in a delivery with many lines at once, with a supplier attached, instead of editing items one at a time.",
      },
      {
        title: "A4 or Letter invoice PDFs",
        text: "With Pro, produce a full-page invoice for a job quote's materials, with your business and tax details.",
      },
    ],
    sections: [
      {
        heading: "A hardware shop POS for thousands of small lines",
        body: [
          "A hardware store is a long-tail business. A single aisle can hold hundreds of near-identical items: wood screws in six lengths, three finishes of the same hinge, silicone in clear, white and brown. Your POS must make those easy to find and hard to confuse. ScanSell stores a SKU, a photo, a category and any number of barcodes for each product, and the search box finds items by name, SKU or barcode.",
          "Most stock arrives with a barcode, so checkout is a scan: point the phone camera, or use a Bluetooth or USB scanner in keyboard mode, and keep scanning items continuously while the customer's basket empties onto the counter. Tags and shelf labels help staff find things. With ScanSell Pro you can print barcode labels and price tags for the loose-bin items, the cut offcuts and anything your supplier did not label.",
          "The free plan holds up to 100 products, which suits a small specialist shop or a workshop counter. A full hardware range is bigger, so plan on Pro for CSV and Google Sheets import to load the catalogue in one go.",
        ],
      },
      {
        heading: "Loose items, offcuts and Quick Sale",
        body: [
          "The things that make hardware awkward are the things with no barcode. Screws from a bin, bolts by the handful, a length of chain cut to order, a bag of sand. For weight-based items, set the unit to kg or g and enter the amount on the sale. For anything else, Quick Sale takes a name and a price and puts it on the receipt, so you are never stuck with a customer waiting and a till that has no button for it.",
          "Be honest with your stock: loose bins drift. Run a stocktake on the fast-moving bins each month and the app shows the difference between what it expected and what you counted. Stock adjustments carry a reason, so breakage and shrinkage are visible rather than hidden.",
        ],
        bullets: [
          "Units: each, kg, g, litre and more, per product",
          "Low-stock alerts and a restock list grouped by supplier (restock list is Pro)",
          "Full stock movement history per item",
        ],
      },
      {
        heading: "Trade customers, tabs and refunds",
        body: [
          "Contractors want an account and a proper invoice. Add them as customers with a customer type, put purchases on store credit, and see their balance and ledger whenever they come in. The overdue list shows who has not settled. The free plan allows five open store-credit accounts; Pro lifts that limit and adds price lists, so a trade customer gets trade prices automatically.",
          "Returns are routine in hardware: wrong size, wrong thread, project cancelled. A refund or void is saved as a new reversal record and the original sale stays untouched, which keeps your books clean. Print the receipt on a 58 mm or 80 mm Bluetooth printer or share it as a PDF. Tax settings match your country, and your accountant can confirm how to treat trade sales.",
        ],
      },
    ],
    steps: [
      {
        title: "Install the app and set up the shop",
        text: "Choose your country, enter business and tax details and decide tax-inclusive or exclusive pricing.",
      },
      {
        title: "Load your catalogue",
        text: "Scan barcodes to create products, or use CSV or Google Sheets import with Pro for a large range.",
      },
      {
        title: "Mark loose lines by weight",
        text: "Set screws, nails and similar items to kg or g and add quick-add buttons for common bins.",
      },
      {
        title: "Open trade accounts",
        text: "Add contractors as customers and put their purchases on store credit.",
      },
    ],
    faqs: [
      {
        q: "Can ScanSell sell screws and nails by weight?",
        a: "Yes. Set the product unit to kg or g and enter the weight on the sale. It does not connect to a scale, so you type in the number your scale shows.",
      },
      {
        q: "Can trade customers have different prices?",
        a: "Yes, with ScanSell Pro. Price lists let you assign wholesale or trade pricing to a customer type.",
      },
      {
        q: "How many products can I add?",
        a: "The free plan allows up to 100 products. Pro is for larger ranges and includes CSV and Google Sheets import to load them quickly.",
      },
      {
        q: "Can I put a contractor's purchases on an account?",
        a: "Yes, through store credit or pay-later sales, with a ledger and a list of overdue balances. The free plan allows five open store-credit accounts.",
      },
      {
        q: "Does it connect to supplier catalogues or ordering?",
        a: "No. Suppliers are kept as records, and the restock list shows what to order, but orders are placed outside the app.",
      },
    ],
    related: [
      "/industries/retail-store-pos",
      "/industries/pet-store-pos",
      "/barcode-label-maker",
      "/inventory-management-app",
      "/guides/inventory-management-for-small-shops",
      "/free-pos-system",
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. Convenience stores
  // ---------------------------------------------------------------------------
  {
    slug: "convenience-store-pos",
    title: "Convenience Store POS App – Free, Fast",
    description:
      "Free convenience store POS app for Android. Scan snacks and drinks fast, record top-ups, close the day with a cash count and print receipts offline.",
    keywords: [
      "convenience store pos",
      "corner shop pos",
      "pos for convenience stores",
      "corner store cash register",
      "mini mart pos",
      "convenience store pos app",
    ],
    eyebrow: "For convenience stores",
    h1: "Convenience store POS app built for fast scanning",
    intro:
      "ScanSell POS is a free convenience store POS app for Android. Scan a basket of snacks and drinks in seconds, keep the fridge and shelves stocked and close the till with a cash count.",
    highlights: [
      {
        title: "Continuous scanning",
        text: "Keep the camera open and scan item after item, or plug in a Bluetooth or USB scanner for the counter.",
      },
      {
        title: "Quick-add buttons",
        text: "Put bags, newspapers or your best-selling drinks on a button so no-barcode items take one tap.",
      },
      {
        title: "Top-ups and services via Quick Sale",
        text: "Record phone top-ups or a service charge as a Quick Sale with a name and an amount.",
      },
      {
        title: "Hold the sale at the door",
        text: "Park a basket when a customer runs back for milk, serve the next person, then resume.",
      },
      {
        title: "Closing with a Z report",
        text: "With Pro, count the till, log pay-ins and pay-outs and close the day with a numbered Z report.",
      },
      {
        title: "Offline, always on",
        text: "No internet needed to sell. Your data stays on the phone or tablet at the counter.",
      },
    ],
    sections: [
      {
        heading: "A corner shop POS where speed is the point",
        body: [
          "A convenience store runs on small baskets and long opening hours. The customer wants a drink, a sandwich, a newspaper and to be gone in a minute, and the queue forms in the rush after work or school. What counts is how few taps each sale takes. ScanSell keeps the checkout screen uncluttered: scan, adjust quantity if needed, choose the payment method, finish. Change is calculated automatically, and where your country rounds cash totals the app applies that rounding.",
          "For the items with no barcode, such as a loose pastry, bags or an in-house hot drink, use quick-add buttons for the ones you sell all day and Quick Sale for anything else. If you ring up on a tablet next to a Bluetooth thermal printer, receipts print only when you want them. If a customer says no thanks, skip it. Otherwise 58 mm and 80 mm printers both work.",
        ],
      },
      {
        heading: "Stock for snacks, drinks and fridge lines",
        body: [
          "The product mix in a convenience store changes fast. Ranges come and go, the fridge turns over daily and a delivery driver may arrive unannounced with twelve lines to unload. Use receive stock to book in a delivery as a single document with a supplier, then check the totals against the delivery note. Anything missing or damaged goes through a stock adjustment with a reason.",
          "Low-stock alerts help you see which lines are about to run out, and the best-seller report shows what is worth shelf space. Use categories with colours to keep drinks, snacks, household and top-ups apart on screen. Several barcodes per product help when a supplier changes packaging or you carry multipacks and singles with the same name.",
        ],
        bullets: [
          "Prices tax-inclusive or tax-exclusive with several tax rates",
          "Pro: barcode labels and shelf price tags, with Letter or A4 sticker sheets",
          "Regulated products such as age-restricted goods are your responsibility; ScanSell does not check age or licences",
        ],
      },
      {
        heading: "Closing the till and keeping the books tidy",
        body: [
          "At the end of the shift, a convenience store needs to know whether the drawer matches the sales. With ScanSell Pro, end-of-day closing lets you count the cash, record any pay-ins (float) or pay-outs (a delivery driver paid in cash) and compare the count with what the app expected. The result is a numbered Z report you can export to PDF or CSV for your bookkeeper.",
          "Reports show sales by day, week and month, plus how customers paid. Refunds and voids are saved as new records, so there are no edited sales to explain later. Back up your data to an encrypted file and keep a copy off the phone. Restoring a backup on a replacement device is always free.",
          "ScanSell is an app on a phone or tablet, not a fiscal register. If your country requires certified equipment for tills, check the rules with your accountant or tax office.",
        ],
      },
    ],
    steps: [
      {
        title: "Install on the counter tablet or phone",
        text: "Download ScanSell from Google Play and pick your country for tax and currency.",
      },
      {
        title: "Scan your shelf into the catalogue",
        text: "Scan each item once to create it, add a price and a category. Use CSV import with Pro for a big range.",
      },
      {
        title: "Set up buttons and a scanner",
        text: "Add quick-add buttons for the no-barcode items and connect a Bluetooth or USB scanner if you want one.",
      },
      {
        title: "Open the till",
        text: "Sell, review receipts, and close with a cash count at the end of each shift.",
      },
    ],
    faqs: [
      {
        q: "How fast is checkout for a typical basket?",
        a: "Scan each item with the camera or a Bluetooth or USB scanner, choose the payment method and finish. Continuous scanning keeps the camera ready for the next item.",
      },
      {
        q: "Can I record phone top-ups and services?",
        a: "Yes, as a Quick Sale with a name and amount. ScanSell does not connect to a top-up provider; it records the sale in your till.",
      },
      {
        q: "Does it check age for restricted products?",
        a: "No. ScanSell does not verify age or handle licences. Follow the rules for restricted goods where you trade.",
      },
      {
        q: "Can I run several tills with one catalogue?",
        a: "No. ScanSell does not sync between phones. Each device has its own data.",
      },
      {
        q: "Does it work during an internet outage?",
        a: "Yes. Selling, stock, receipts and reports work offline.",
      },
    ],
    related: [
      "/industries/grocery-store-pos",
      "/industries/kirana-store-billing",
      "/barcode-scanner-pos",
      "/cash-register-app",
      "/free-barcode-scanner-app",
      "/countries/united-kingdom",
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. Thrift stores
  // ---------------------------------------------------------------------------
  {
    slug: "thrift-store-pos",
    title: "Thrift Store POS App – Free for Android",
    description:
      "Free thrift store POS app for Android. Ring up one-of-a-kind items with Quick Sale, print your own price labels, track categories and share receipts.",
    keywords: [
      "thrift store pos",
      "charity shop pos",
      "vintage shop pos",
      "second hand store pos",
      "pos for thrift stores",
      "resale shop cash register",
    ],
    eyebrow: "For thrift and charity shops",
    h1: "Thrift store POS app for one-of-a-kind items",
    intro:
      "ScanSell POS is a free thrift store POS app for Android. Ring up donated and second-hand items that have no barcode, price them your own way and see what sells by category.",
    highlights: [
      {
        title: "Quick Sale for unique items",
        text: "A 1970s lamp, a jumper, a box of mugs. Type a name and a price and sell it. No product record needed.",
      },
      {
        title: "Your own price labels",
        text: "With Pro, create barcode labels and price tags with your own codes and print them in batches on sticker sheets or a label roll.",
      },
      {
        title: "Category reports",
        text: "Group sales into clothes, books, homeware and bric-a-brac, and see which rooms of the shop earn the most.",
      },
      {
        title: "Quick-add price points",
        text: "Make buttons for common flat prices, such as a three-pound shirt, so clothing racks ring up in one tap.",
      },
      {
        title: "Receipts by PDF",
        text: "Share a receipt over WhatsApp or email, or print on a Bluetooth thermal printer at the counter.",
      },
      {
        title: "Works offline at pop-ups",
        text: "Sell at a church hall sale or a street stand with no signal. Data lives on the device.",
      },
    ],
    sections: [
      {
        heading: "A POS for second-hand stock that has no barcodes",
        body: [
          "Thrift is the opposite of a supermarket. Almost nothing you sell was ever labelled, nothing is replenished and most items exist only once. A conventional POS wants a product record for every item. That is why many thrift shops end up using an empty till and a notebook. ScanSell does not make you create a product for a one-off item. Quick Sale takes a name, a price and a quantity and puts the item on the receipt.",
          "Some shops sort by price instead of by item, such as everything on this rail is five. For those, create a product per price point, for example Shirt - 5 or Book - 2, and set quick-add buttons. Your helpers then tap a button rather than type a price. The same buttons can sit in categories like clothing, books or homeware, so reports tell you which part of the shop is carrying the week.",
        ],
      },
      {
        heading: "Pricing and labelling donated and vintage items",
        body: [
          "Higher-value pieces, such as designer coats, furniture or a vinyl record, usually deserve a tag. With ScanSell Pro you can create your own barcode or QR labels and shelf price tags, print them in batches and stick them on. That lets a volunteer scan an item at the till instead of reading a handwritten price. If you also sell new stock, such as greeting cards or donated-new items that already have barcodes, those scan as normal.",
          "Be clear about what the app does not do. ScanSell does not track which donor or consignor gave an item, and it has no consignment payouts. If you sell on commission for others, keep that record elsewhere and use ScanSell for the sales side. For gift-aid or similar charity tax schemes, ScanSell does not file anything; speak to your accountant or the relevant authority about what applies to your organisation.",
        ],
        bullets: [
          "Photos on products for the few items you list",
          "Categories with colours to match rails and shelves",
          "Receipt review before saving, so a mistyped price is caught",
        ],
      },
      {
        heading: "Volunteers, cash and the end of the day",
        body: [
          "Thrift shops often have rotating volunteers who handle the till. Keep the screen simple: quick-add buttons, a Quick Sale key and a clear payment screen. Cash is common, so the app calculates change and, where your country rounds cash, applies that too. Card payments run on your own terminal and are recorded in ScanSell as card.",
          "With ScanSell Pro, close the day with a cash count, pay-ins and pay-outs and a numbered Z report. That helps when different volunteers cover different shifts. Without Pro, daily sales totals and best sellers are still available. The app has no staff accounts, so all sales go through the same device and are not attributed to individual volunteers. Refunds are saved as reversal records, never as edited sales.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell on the till phone or tablet",
        text: "No sign-up needed. Choose your country for currency and tax.",
      },
      {
        title: "Create price-point buttons",
        text: "Add products like Shirt 5 and Book 2, put them in categories and mark them as quick-add.",
      },
      {
        title: "Use Quick Sale for the rest",
        text: "Anything unique goes through Quick Sale with a name and price.",
      },
      {
        title: "Label the valuable items",
        text: "With Pro, print your own barcode labels and tags for furniture, coats and collectables.",
      },
    ],
    faqs: [
      {
        q: "Can I sell items that are not in the system?",
        a: "Yes. Quick Sale lets you enter a name, price and quantity for anything without a product record or barcode.",
      },
      {
        q: "Can I print my own price labels?",
        a: "Yes, with ScanSell Pro. You can make barcode labels, QR labels and shelf price tags and print them in batches as a PDF for sticker sheets or a label roll.",
      },
      {
        q: "Does ScanSell support consignment?",
        a: "No. It has no consignor records or payout tracking. Keep consignment records separately.",
      },
      {
        q: "Can volunteers log in separately?",
        a: "No. ScanSell has no staff accounts or permissions. You can protect the app with a PIN or fingerprint lock.",
      },
      {
        q: "Does it work offline at a pop-up sale?",
        a: "Yes. Sales and receipts are stored on the device and work with no internet.",
      },
    ],
    related: [
      "/industries/market-stall-pos",
      "/industries/boutique-pos",
      "/industries/bookstore-pos",
      "/barcode-label-maker",
      "/offline-pos",
      "/free-pos-app",
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. Farmers markets
  // ---------------------------------------------------------------------------
  {
    slug: "farmers-market-pos",
    title: "Farmers Market POS App – Free, Offline",
    description:
      "Free farmers market POS app for Android. Sell produce by the kilo, take cash and card payments, work with no signal in the field and close the day.",
    keywords: [
      "farmers market pos",
      "farm stand pos",
      "pos for farmers market vendors",
      "farm shop pos",
      "produce stand cash register",
      "offline pos for farmers",
    ],
    eyebrow: "For farm stands and markets",
    h1: "Farmers market POS app for produce, eggs and farm stands",
    intro:
      "ScanSell POS is a free farmers market POS app for Android. Sell loose produce by the kilo, take cash, card or bank transfer and keep selling at a field gate with no signal.",
    highlights: [
      {
        title: "Produce by kg or by the bunch",
        text: "Set potatoes and apples to kg, eggs to each, and enter the weight at the stand. The price follows.",
      },
      {
        title: "No internet needed",
        text: "A field, a barn or a village green with no signal is fine. Everything is stored on the phone.",
      },
      {
        title: "Quick-add for the regulars",
        text: "Eggs, honey, a bag of carrots: one button each. Seasonal lines can be added or removed in a few taps.",
      },
      {
        title: "Cash float and closing",
        text: "With Pro, record your starting float, pay-ins and pay-outs, count the cash box and close with a Z report.",
      },
      {
        title: "Tabs for regulars and cafes",
        text: "Put a local cafe's weekly veg order on a tab and record the payment when they settle.",
      },
      {
        title: "Receipts without a printer",
        text: "Share a PDF receipt by WhatsApp or email, or carry a small Bluetooth thermal printer.",
      },
    ],
    sections: [
      {
        heading: "A farm stand cash register that goes where you go",
        body: [
          "A farm stand is a trestle table, a cash box and often no mobile coverage. The produce changes with the season: asparagus in spring, tomatoes in summer, squash in autumn. Your POS needs to change as easily. In ScanSell you add a product in a few seconds, give it a price and a unit such as kg or each, and switch it off or delete it when the season ends.",
          "Loose produce is sold by weight, so set the unit to kg or g and enter what your scale shows. ScanSell does not read a scale directly, but the sum is calculated for you, so there is no mental arithmetic with a queue waiting. For fixed-price items such as a dozen eggs or a jar of jam, use quick-add buttons. For a one-off such as a bag of windfalls, Quick Sale takes a name and price.",
        ],
      },
      {
        heading: "Track the harvest, not only the takings",
        body: [
          "Farm stock behaves differently to shop stock. You do not order it, you pick or collect it, and what you bring to market is decided the night before. Use receive stock, or a stock adjustment with a reason, to record what came off the farm, and let sales count it down. At the end of the day you see what is left, which tells you what to sell at the next market, put in a box scheme or take to a stockist.",
          "Products have units, categories and photos, which helps visitors and helpers recognise varieties. Reports show best sellers by day, week and month. Over a season they show which stalls and which products are worth the early start. If you sell the same product at different markets, compare day totals to see which pitch is earning.",
        ],
        bullets: [
          "Stock adjustments with a reason, for waste, tasting samples or gifts",
          "Prices tax-inclusive or exclusive; many fresh foods have special tax treatment, so check with your accountant",
          "Encrypted backups (Pro) saved anywhere via the phone's file picker",
        ],
      },
      {
        heading: "Payments, floats and wet days",
        body: [
          "Customers pay with cash, card or bank transfer, or split between them. Card payments go through your own card reader or terminal; ScanSell records the method and does not process the payment. Where your market accepts QR payments, you can show your payment QR on the checkout screen. The app cannot confirm that money arrived, so you check on your own banking app before handing over the goods.",
          "With ScanSell Pro, end-of-day closing helps you start the next market on the right foot: count the cash box, compare it with the sales, log what you paid out for change or a stall fee and keep a numbered Z report for your records. On a rainy day, hold the sale while someone searches for a bag, and the app keeps the cart in place.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell on your phone",
        text: "The app is free and does not require an account or an internet connection to sell.",
      },
      {
        title: "Add this week's produce",
        text: "Create items with a price and a unit: kg for loose goods, each for eggs and jars.",
      },
      {
        title: "Add a float and a way to get paid",
        text: "Decide how much change to start with, and if you use a QR payment, add it in the app.",
      },
      {
        title: "Sell, then count up",
        text: "Check what is left in the crates and close the day when the stall is packed away.",
      },
    ],
    faqs: [
      {
        q: "Can I sell loose vegetables by weight?",
        a: "Yes. Set the product unit to kg or g, enter the weight when selling and ScanSell works out the price. Type in the weight from your own scale.",
      },
      {
        q: "Will it work with no phone signal?",
        a: "Yes. Selling, stock, receipts and reports work offline. Internet is only used for optional Google sign-in and Google Sheets import.",
      },
      {
        q: "Can I take card payments?",
        a: "ScanSell records card payments but does not process them. Use your own card reader or terminal and record the sale as card.",
      },
      {
        q: "Does it track my cash float?",
        a: "With ScanSell Pro, end-of-day closing includes a cash count, pay-ins and pay-outs and a numbered Z report.",
      },
      {
        q: "Does it handle box schemes or subscriptions?",
        a: "No. ScanSell has no recurring orders or delivery scheduling. It is a point of sale for the stand.",
      },
    ],
    related: [
      "/industries/market-stall-pos",
      "/industries/grocery-store-pos",
      "/industries/florist-pos",
      "/offline-pos",
      "/guides/set-up-a-till-for-a-market-stall",
      "/countries/usa",
    ],
  },

  // ---------------------------------------------------------------------------
  // 7. Bookstores
  // ---------------------------------------------------------------------------
  {
    slug: "bookstore-pos",
    title: "Bookstore POS App – Free ISBN Scanning",
    description:
      "Free bookstore POS app for Android. Scan ISBN-13 barcodes with your camera, sell second-hand books and stationery, track stock and print receipts.",
    keywords: [
      "bookstore pos",
      "bookshop pos",
      "pos for bookstores",
      "isbn barcode scanner pos",
      "second hand bookshop pos",
      "stationery shop pos",
    ],
    eyebrow: "For bookshops and stationers",
    h1: "Free bookstore POS app with ISBN barcode scanning",
    intro:
      "ScanSell POS is a free bookstore POS app for Android. Scan the ISBN barcode on the back of a book with your camera, sell second-hand titles and stationery and see what is selling.",
    highlights: [
      {
        title: "Scan ISBN-13 barcodes",
        text: "Books carry an EAN-13 barcode of their ISBN. Scan it with the phone camera, or a Bluetooth or USB scanner, to add the title to a sale.",
      },
      {
        title: "Second-hand and rare books",
        text: "Used books often have a pencilled price and a worn barcode. Use Quick Sale or your own labels (Pro).",
      },
      {
        title: "Stationery with variants",
        text: "Sell notebooks, pens and cards, with variants for colour or size (Pro) and categories for each aisle.",
      },
      {
        title: "Stock that stays true",
        text: "Receive stock by document, run a stocktake on a section and adjust with reasons such as damaged or lost.",
      },
      {
        title: "Customer purchase history",
        text: "Add regulars to the customer list and look up what they bought before.",
      },
      {
        title: "Receipts for gifts",
        text: "Share a PDF receipt by email or message so a gift can be returned or exchanged.",
      },
    ],
    sections: [
      {
        heading: "ISBN scanning for a bookshop POS",
        body: [
          "New books arrive with a barcode that encodes the ISBN-13, and most scanners treat it as a standard EAN-13. That makes the first load of your catalogue simple: scan a book's barcode to create the product, type the title and price, choose a category such as fiction, children's or travel, and move to the next. After that, every sale is a scan. The phone camera reads the code in a moment, and continuous scanning lets you ring up a stack of paperbacks without tapping between items.",
          "Because one title can come in several editions, a product can hold several barcodes. If you buy the paperback from two wholesalers with different codes, both can point to the same record. Use a SKU for your own shelf code or section reference. Import from CSV or Google Sheets (Pro) is useful if your stock list already lives in a spreadsheet. The free plan holds up to 100 products, so a larger shop will want Pro.",
          "ScanSell does not look up titles, authors or covers from an ISBN database. You type the name yourself, and can add a photo if you wish.",
        ],
      },
      {
        heading: "Second-hand books, stationery and the odd extras",
        body: [
          "A second-hand shelf has a different logic. Each copy is its own item, priced by condition, and many have no barcode or have a price pencilled inside the cover. Quick Sale suits this well: type the title or just used paperback, enter the price and sell. If you want a barcode on each copy, ScanSell Pro prints your own labels and price tags in batches on sticker sheets, so used books can scan like new ones.",
          "Stationery is the opposite: lots of small variants. A notebook comes in three sizes and four covers, and a pen in a dozen colours. With Pro, variants keep those together under a single product, so your list does not grow into hundreds of near-duplicates. Bundles are available too, for example a school supplies pack that deducts each component from stock.",
        ],
        bullets: [
          "Categories with colours for sections of the shop",
          "Low-stock alerts on school-term essentials and best-selling titles",
          "Restock list grouped by supplier (Pro)",
        ],
      },
      {
        heading: "Author events, special orders and returns",
        body: [
          "At a book signing or a festival stall, you can take the phone anywhere. ScanSell works offline, so a field in a book festival is no problem. Hold a sale if a customer goes off to pick up another title, then resume it.",
          "One thing the app does not do is special orders. There is no customer order book and no supplier ordering. Keep that list on paper or in a spreadsheet and use ScanSell for the sale itself. What you can do is take part-paid sales, so a customer can pay now and settle later. Returns are saved as refund records and the original sale is never edited. If a customer needs proof of purchase for an exchange, share the PDF receipt.",
          "Tax on books varies by country and sometimes by type of book, so confirm the correct rates with your accountant, then set them up once in the app.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell on Android",
        text: "Pick your country so currency, tax and paper size match your shop.",
      },
      {
        title: "Scan your stock into the catalogue",
        text: "Scan each ISBN barcode, then type a title, price and category. Repeat for each section.",
      },
      {
        title: "Handle used books",
        text: "Use Quick Sale for individual copies, or print your own labels with Pro.",
      },
      {
        title: "Start selling and review weekly",
        text: "Check best sellers and low-stock alerts to decide what to reorder.",
      },
    ],
    faqs: [
      {
        q: "Can ScanSell scan the ISBN barcode on books?",
        a: "Yes. The barcode on the back of a new book is a standard EAN-13 that encodes the ISBN-13, and the phone camera or a Bluetooth scanner reads it. You still type the title and price once.",
      },
      {
        q: "Does it fill in titles and covers automatically?",
        a: "No. ScanSell does not look up ISBN databases. You enter the name and price, and can add a photo yourself.",
      },
      {
        q: "How do I sell second-hand books with no barcode?",
        a: "Use Quick Sale with a name and a price. With ScanSell Pro you can also print your own barcode labels and price tags.",
      },
      {
        q: "Can I manage special orders for customers?",
        a: "No. There is no special-order or customer order book. You can record part-paid sales, but keep the order list elsewhere.",
      },
      {
        q: "Is it free for a small bookshop?",
        a: "ScanSell is free to download, with selling, scanning, stock, customers, receipts and printing free with no time limit and no ads. The free plan holds up to 100 products. Larger catalogues and imports need optional Pro.",
      },
    ],
    related: [
      "/industries/thrift-store-pos",
      "/industries/retail-store-pos",
      "/barcode-scanner-pos",
      "/free-barcode-scanner-app",
      "/barcode-label-maker",
      "/countries/united-kingdom",
    ],
  },

  // ---------------------------------------------------------------------------
  // 8. Phone accessories shops
  // ---------------------------------------------------------------------------
  {
    slug: "phone-accessories-shop-pos",
    title: "Phone Accessories Shop POS – Free App",
    description:
      "Free POS app for phone accessories shops. Handle cases and screen protectors by phone model, scan chargers, track low stock and share receipts.",
    keywords: [
      "phone accessories shop pos",
      "mobile shop pos",
      "phone case shop pos",
      "mobile accessories billing",
      "pos for phone shops",
      "phone accessories inventory",
    ],
    eyebrow: "For mobile accessory shops",
    h1: "POS app for phone accessories shops: cases, chargers and screen protectors",
    intro:
      "ScanSell POS is a free POS app for mobile accessory shops on Android. Keep cases and screen protectors straight by phone model, scan chargers and cables and know what to reorder.",
    highlights: [
      {
        title: "Variants by model and colour",
        text: "With Pro, one case design can hold a variant for every phone model and colour, each with its own stock count.",
      },
      {
        title: "Scan chargers and cables",
        text: "Branded accessories scan straight in. Add several barcodes when a supplier's packaging changes.",
      },
      {
        title: "Low-stock alerts",
        text: "The screen protector for last year's best-selling phone goes fast. See it before it hits zero.",
      },
      {
        title: "Receipts that support returns",
        text: "Share a PDF receipt by WhatsApp so a customer has proof of purchase for a faulty cable.",
      },
      {
        title: "Quick Sale for fitting and extras",
        text: "Charge for applying a screen protector or a custom print as a Quick Sale line.",
      },
      {
        title: "Price tags for the wall",
        text: "With Pro, print shelf price tags and barcode labels for peg-wall items in batches.",
      },
    ],
    sections: [
      {
        heading: "A mobile accessories POS that copes with phone models",
        body: [
          "Accessory stock multiplies quickly. One clear case in eight shapes, three screen protector types for each phone, four cable lengths in two colours. If every combination is a separate product, your list becomes unmanageable and mistakes creep in at the till. ScanSell Pro variants give each product a set of options, such as model and colour, and track stock for each combination. Search for the model, tap the variant, sell.",
          "On the free plan, a small shop can create each combination as its own product and use categories to keep them apart. The free limit is 100 products, so it suits a shop with a narrow range or a market stall. If your range is wider, plan on Pro and use CSV or Google Sheets import to bring your supplier's list in.",
        ],
      },
      {
        heading: "Keep stock moving when new phones launch",
        body: [
          "Demand in this trade follows the release calendar. A new phone launches and its cases and glass protectors sell for months, while accessories for older models slow down and tie up cash. Reports show best sellers and the movement history shows what has not sold, so you can see which models deserve shelf space. Set a low-stock level for fast sellers and ScanSell warns you in advance. The restock list (Pro) groups what is short by supplier, so a bulk order is quick to put together.",
          "When a parcel arrives, use receive stock to book it in as one document with many lines. A tray of mixed cases is far faster to enter this way than item by item. Use a stocktake on a wall section when the count drifts, and a stock adjustment with a reason, such as damaged on arrival or faulty, for write-offs.",
        ],
        bullets: [
          "SKU per product for your own shelf codes",
          "Photos on products, helpful for similar-looking cases",
          "Categories with colours: cases, glass, cables, power banks, audio",
        ],
      },
      {
        heading: "Checkout, returns and what ScanSell does not do",
        body: [
          "At the counter, scan the pack and take payment. Cash, card, bank transfer and split payments can all be recorded. Card payments go through your own terminal; ScanSell does not process them. Local methods from your country profile are included, such as UPI in India, and QR Pay can show your payment QR at checkout.",
          "Returns are common with accessories: wrong model, a faulty cable. A refund is saved as a reversal record and the original sale stays untouched, and the shared PDF receipt shows what the customer bought and when. ScanSell is a point of sale and stock app. It does not do repair-job tracking, IMEI or serial records, warranty claims or trade-ins. If you also repair phones, keep that workflow elsewhere and use ScanSell for the accessories and parts you sell.",
          "Prices can be tax-inclusive or exclusive, with GST, VAT or sales tax set up for your country. Check the correct rates with your accountant.",
        ],
      },
    ],
    steps: [
      {
        title: "Install the app and set your country",
        text: "No sign-up. Currency, tax and receipt size follow the country you choose.",
      },
      {
        title: "Build your catalogue",
        text: "Scan or import products. With Pro, add model and colour variants. Otherwise, create one product per combination.",
      },
      {
        title: "Book in your stock",
        text: "Use receive stock for each supplier delivery and set low-stock levels for the fast sellers.",
      },
      {
        title: "Sell, share receipts and reorder",
        text: "Review best sellers weekly and use the restock list to reorder.",
      },
    ],
    faqs: [
      {
        q: "Can I keep cases for different phone models in one product?",
        a: "Yes, with ScanSell Pro. Variants let one product hold options such as model and colour, each with its own stock level. On the free plan, create separate products.",
      },
      {
        q: "Does ScanSell track IMEI numbers or repairs?",
        a: "No. It has no IMEI or serial records, repair jobs or warranty tracking. It is for selling accessories and managing stock.",
      },
      {
        q: "Can I scan chargers and cables?",
        a: "Yes, with the phone camera or a Bluetooth or USB barcode scanner. Items without a barcode go through Quick Sale.",
      },
      {
        q: "What happens when a customer returns a faulty item?",
        a: "Record a refund. It is saved as a new reversal record and the original sale stays as it was.",
      },
      {
        q: "Can I import my supplier's product list?",
        a: "With ScanSell Pro you can import products from a CSV file or a shared Google Sheet, with a preview before anything is saved.",
      },
    ],
    related: [
      "/industries/retail-store-pos",
      "/industries/clothing-store-pos",
      "/barcode-scanner-pos",
      "/inventory-management-app",
      "/countries/india",
      "/mobile-pos-app",
    ],
  },

  // ---------------------------------------------------------------------------
  // 9. Clothing stores
  // ---------------------------------------------------------------------------
  {
    slug: "clothing-store-pos",
    title: "Clothing Store POS App – Sizes & Returns",
    description:
      "Free clothing store POS app for Android. Handle size and colour stock with variants, process exchanges as records, scan tags and close with a Z report.",
    keywords: [
      "clothing store pos",
      "apparel pos",
      "pos for clothing stores",
      "clothes shop billing software",
      "garment shop pos",
      "fashion retail pos android",
    ],
    eyebrow: "For clothing retailers",
    h1: "Clothing store POS app for sizes, colours and high-volume returns",
    intro:
      "ScanSell POS is a free clothing store POS app for Android. Track every size and colour, scan hang tags quickly, record returns and exchanges and close the day with a cash count.",
    highlights: [
      {
        title: "Size and colour variants",
        text: "With Pro, one shirt holds S, M, L and XL in each colour, with a separate stock count for every combination.",
      },
      {
        title: "Scan hang tags",
        text: "Print or attach barcodes to each size and scan them at the till. A basket of eight items goes in without searching.",
      },
      {
        title: "Returns and exchanges",
        text: "Record a return as a reversal, then ring up the replacement on a new sale. The history keeps both.",
      },
      {
        title: "Low stock by size",
        text: "See that the medium is gone while the large still sits on the rail, and reorder the right sizes.",
      },
      {
        title: "Z report at close",
        text: "With Pro, count the till, record pay-outs and close with a numbered Z report.",
      },
      {
        title: "Receipt logo and footer",
        text: "With Pro, put your logo, return policy line and payment QR on printed or PDF receipts.",
      },
    ],
    sections: [
      {
        heading: "Variants make size and colour stock manageable",
        body: [
          "A volume clothing shop lives and dies by sizes. A t-shirt in five sizes and six colours is thirty distinct stock lines, and a store with two hundred styles is a catalogue of thousands. Selling from a flat list of items named blue T-shirt M invites mistakes. ScanSell Pro variants group these under one product, such as Crew T-shirt, with options for size and colour. Each combination has its own stock, SKU and barcode.",
          "That means the till and the stockroom agree. When the last medium black sells, the stock goes to zero for that variant only, and the low-stock alert tells you before a customer finds the gap on the rail. The restock list (Pro) groups short items by supplier, and receive stock lets you enter a whole delivery, with each size line, in one document.",
          "On the free plan, which holds up to 100 products, create each size as a product. That is workable for a small capsule range or a market rail, but variants are the better route for a full shop.",
        ],
      },
      {
        heading: "Tags, scanning and fast clothing checkout",
        body: [
          "Most branded stock arrives with a barcode on the tag. For your own labels, own-brand lines and second-season stock, ScanSell Pro prints barcode labels and price tags in batches as PDFs for sticker sheets or a label roll. At the till, scan each tag with the phone camera or a Bluetooth or USB scanner and keep going without stopping between items.",
          "For fitting-room queues, hold a sale while the customer checks one more size, and resume it when they come back. The free plan keeps one parked sale. For items with no tag, such as a pair of socks from a loose basket, use Quick Sale or a quick-add button. Receipts can be printed on a 58 mm or 80 mm Bluetooth thermal printer or shared as a PDF.",
        ],
        bullets: [
          "Categories with colours: womenswear, menswear, kids, accessories",
          "Prices tax-inclusive or exclusive, set per your country",
          "Pro: A4 or Letter invoice PDF for wholesale or school-uniform orders",
        ],
      },
      {
        heading: "Returns, exchanges and end-of-season",
        body: [
          "Clothing returns are frequent, and often an exchange for a different size. In ScanSell, a return is a refund record linked to the original sale, which is never edited or deleted. Then ring up the replacement item as a normal new sale. Your stock goes back up for the returned size and down for the new one. Share the PDF receipt so customers have a clear record, and set the return policy as a footer line on the receipt with Pro.",
          "At the end of a season, reports show best sellers by day, week or month and by payment method, so you can see what to mark down and what to reorder. ScanSell does not manage store-wide promotions, loyalty schemes or online sales. It is a point of sale and stock tool for the shop floor.",
          "Your tax position on clothing can depend on country and, in some places, on the type of garment. Check the right rates with your accountant before you set them up.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell and choose your country",
        text: "Set tax-inclusive or exclusive prices and add your business details for receipts.",
      },
      {
        title: "Add styles with size and colour variants",
        text: "With Pro, create each style once and add the options. Import from CSV or Google Sheets for a big catalogue.",
      },
      {
        title: "Tag and receive stock",
        text: "Attach manufacturer or own barcode labels and book deliveries in with receive stock.",
      },
      {
        title: "Sell and close",
        text: "Scan tags at the till and close the day with a cash count and Z report.",
      },
    ],
    faqs: [
      {
        q: "Can I track stock by size and colour?",
        a: "Yes, with ScanSell Pro. Variants hold options such as size and colour, each with its own stock count and barcode. On the free plan, create each combination as a product.",
      },
      {
        q: "How does an exchange work?",
        a: "Record the return as a refund against the original sale and ring up the new size as a normal sale. Stock updates for both items.",
      },
      {
        q: "How is this different from the boutique page?",
        a: "The boutique page covers small curated shops and gifts. This page is for higher-volume apparel with many sizes, tags and frequent returns.",
      },
      {
        q: "Can I print labels for my own brand?",
        a: "Yes, with ScanSell Pro. You can print barcode labels and price tags in batches.",
      },
      {
        q: "Does it support loyalty points or online orders?",
        a: "No. ScanSell has no loyalty points, gift cards or e-commerce. It is a point of sale and stock app for the shop.",
      },
    ],
    related: [
      "/industries/boutique-pos",
      "/industries/thrift-store-pos",
      "/industries/retail-store-pos",
      "/barcode-label-maker",
      "/inventory-management-app",
      "/countries/australia",
    ],
  },

  // ---------------------------------------------------------------------------
  // 10. Toy stores
  // ---------------------------------------------------------------------------
  {
    slug: "toy-store-pos",
    title: "Toy Store POS App – Free for Android",
    description:
      "Free toy store POS app for Android. Scan boxed toys, plan for holiday peaks with stock alerts, share PDF gift receipts and print on a Bluetooth printer.",
    keywords: [
      "toy store pos",
      "toy shop pos",
      "pos for toy stores",
      "toy shop inventory app",
      "gift shop pos",
      "seasonal retail pos",
    ],
    eyebrow: "For toy shops",
    h1: "Toy store POS app for seasonal peaks and gift receipts",
    intro:
      "ScanSell POS is a free toy store POS app for Android. Scan boxed toys and games, keep tabs on hot sellers before the holiday rush and send a PDF receipt for anything bought as a present.",
    highlights: [
      {
        title: "Scan boxed toys",
        text: "Games, puzzles and figures scan by camera or Bluetooth scanner. Several barcodes per item cover re-boxed editions.",
      },
      {
        title: "Low-stock alerts for hits",
        text: "The toy every child wants sells out in days. Set a low-stock level and see it coming.",
      },
      {
        title: "PDF receipts for gifts",
        text: "Share a PDF receipt by email or message so the gift giver can pass it on without the price printed on the toy.",
      },
      {
        title: "Hold a sale while they decide",
        text: "Park a basket while a family thinks it over, serve the next customer and resume when they come back.",
      },
      {
        title: "Reports for the peak weeks",
        text: "Compare daily sales across November and December and see which categories carry the season.",
      },
      {
        title: "Works offline at fairs",
        text: "Take a stall at a school fair or a toy convention. Everything is stored on the phone.",
      },
    ],
    sections: [
      {
        heading: "A toy shop POS for a business of peaks",
        body: [
          "A toy shop earns much of its year in a few weeks. The rest of the time it is birthday gifts and a trickle of pocket-money buys. A POS has to be calm in January and fast on the last Saturday before the holidays. ScanSell is a light app: scan the box, tap the payment method and the sale is done. With continuous scanning, a pile of gifts goes through without stopping between items.",
          "Plan the peak with real numbers. Reports show best sellers and sales by day, week and month, and the stock movement history shows what actually sold and when. Last year's reports are on your phone, so you can see how fast the top lines went and set your low-stock levels with that in mind. The restock list (Pro) groups items by supplier, so a large reorder before the season is easier to put together.",
        ],
      },
      {
        heading: "Stock for boxed toys, loose bits and impulse buys",
        body: [
          "Toy stock is mostly boxed and barcoded, which suits scanning. Then there are pocket-money items sold singly from a basket, such as bouncy balls, stickers and sweets, with no barcode. Use quick-add buttons for the common ones and Quick Sale for anything else. Categories with colours help staff and customers move between age groups, brands and price points.",
          "Delivery season brings pallets. Use receive stock to book each delivery in as one document with a supplier, and a stocktake on a section when the count looks wrong. Damaged boxes can be recorded with a stock adjustment and a reason. With ScanSell Pro, bundles let you offer a gift set, such as a doll with extra outfits, that deducts each component from stock when it sells. Variants cover the same toy in different colours.",
        ],
        bullets: [
          "Several barcodes per product for different pack runs",
          "Pro: barcode labels and shelf price tags for own-label or unlabelled stock",
          "Photos on products help staff find the right item fast",
        ],
      },
      {
        heading: "Gift receipts, returns and busy-season habits",
        body: [
          "Gifts are returned and exchanged more than most goods. ScanSell has no special gift receipt that hides prices, but you can share a PDF receipt by email or WhatsApp, which gives the buyer a proof of purchase to pass on. If your shop has a policy, put it in the receipt footer with ScanSell Pro. When something comes back, record a refund. It is saved as a reversal record and the original sale stays as it was.",
          "ScanSell does not have gift cards or loyalty points, so keep any voucher scheme separate. It also has no online shop link, so website and marketplace orders are outside the app. For the busy weeks, use hold sale to keep a queue moving, add a second device only if you do not need shared stock, since phones do not sync, and finish each day with a count. With Pro, end-of-day closing gives you a cash count and a numbered Z report.",
          "Toy safety labelling and age-rating rules are your own responsibility, and tax rules vary by country, so check both locally.",
        ],
      },
    ],
    steps: [
      {
        title: "Install ScanSell on Android",
        text: "Choose your country so tax, currency and receipt size are right from the start.",
      },
      {
        title: "Scan your range in",
        text: "Scan the barcode on each box, add a price and a category. Use CSV import with Pro for a large range.",
      },
      {
        title: "Set low-stock levels for the hits",
        text: "Use last year's best sellers to decide which lines need an early warning.",
      },
      {
        title: "Sell, share receipts and review",
        text: "Send PDF receipts for presents and check daily reports during the peak.",
      },
    ],
    faqs: [
      {
        q: "Can I give customers a gift receipt?",
        a: "You can share a PDF receipt by email, WhatsApp or any messaging app, or print one. ScanSell has no separate price-hidden gift receipt format.",
      },
      {
        q: "Does ScanSell sell or track gift cards?",
        a: "No. It has no gift cards or loyalty points. You can use store credit for customer tabs, which is different.",
      },
      {
        q: "How do I prepare for the holiday rush?",
        a: "Review last year's best sellers, set low-stock levels, book deliveries in with receive stock and keep hold sale and quick-add buttons ready for the queue.",
      },
      {
        q: "Can I sell toys sold singly from a basket?",
        a: "Yes. Use quick-add buttons for common items and Quick Sale for anything without a barcode.",
      },
      {
        q: "Do I need internet to sell at a toy fair?",
        a: "No. Selling, stock and receipts work offline and are stored on your device.",
      },
    ],
    related: [
      "/industries/retail-store-pos",
      "/industries/boutique-pos",
      "/industries/bookstore-pos",
      "/mobile-pos-app",
      "/free-pos-for-small-business",
      "/countries/canada",
    ],
  },
];

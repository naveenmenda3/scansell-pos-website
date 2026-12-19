import type { Guide } from "./types";

export const guidesA: Guide[] = [
  {
    slug: "how-to-choose-a-pos-system",
    title: "How to Choose a POS System: 2026 Checklist",
    description:
      "How to choose a POS system for a small business: a practical checklist covering offline use, hardware, tax, inventory, data ownership and real costs.",
    keywords: [
      "how to choose a pos system",
      "pos system checklist",
      "best free pos app for small business",
      "pos system for small business",
      "free pos app",
      "offline pos",
    ],
    h1: "How to choose a POS system for a small business (checklist)",
    excerpt:
      "A practical POS system checklist for small shops, cafés, stalls and food trucks: offline use, hardware, tax, inventory, data ownership and what it really costs.",
    datePublished: "2026-11-11",
    dateModified: "2026-11-11",
    readingMinutes: 6,
    body: [
      {
        type: "p",
        text: "A POS system is the thing you touch more than anything else in your shop. You ring up every sale on it, check stock on it and count the cash against it at night. Pick the wrong one and you feel it every day: slow checkouts, stock numbers you can’t trust, or a monthly bill that keeps growing.",
      },
      {
        type: "p",
        text: "This guide is the checklist I would hand a friend who is opening a small shop, café, stall or food truck. It works for any POS system, paid or free. Where it helps, I’ll say how ScanSell, our free Android POS app, handles each point, including the things it does not do.",
      },
      { type: "h2", text: "Start with how you actually sell" },
      {
        type: "p",
        text: "Before you compare features, write down three things about your business. The answers rule out half the options straight away.",
      },
      {
        type: "ul",
        items: [
          "Where you sell: one counter, a market pitch with patchy signal, a van, or several shops.",
          "How many people sell at once: one phone at one counter is a very different job from four tills that must share stock.",
          "What you sell: 30 drinks with no barcodes, 3,000 packaged items with barcodes, or clothes in sizes and colours.",
        ],
      },
      {
        type: "p",
        text: "A food truck selling ten menu items needs speed and little else. A grocery shop needs barcode scanning and stock you can trust. A clothing boutique needs variants. Keep your answers in front of you while you read the rest.",
      },
      { type: "h2", text: "The POS system checklist" },
      { type: "h3", text: "1. Does it work offline?" },
      {
        type: "p",
        text: "Many POS apps keep everything on a server. When the internet drops, so does your till. Ask exactly what still works with no connection: can you ring up sales, look up prices, print receipts and see today’s total? If the answer is “only for a while” or “it queues sales”, test it with your phone in airplane mode.",
      },
      {
        type: "p",
        text: "ScanSell is built offline first. Selling, stock, receipts and reports all work with no internet, because the data lives on your phone or tablet.",
      },
      { type: "h3", text: "2. What hardware do you need?" },
      {
        type: "p",
        text: "Some systems need their own terminal, stand and cash drawer before you sell a single item. For a small shop, an Android phone you already own is often enough. Check which extras the software supports:",
      },
      {
        type: "ul",
        items: [
          "Barcode scanning with the phone camera, and whether it can scan continuously for busy queues.",
          "External Bluetooth or USB barcode scanners.",
          "Receipt printers: which paper widths (58 mm or 80 mm) and which connection.",
          "Label printing for barcodes and shelf price tags.",
        ],
      },
      { type: "h3", text: "3. Can it handle your tax?" },
      {
        type: "p",
        text: "Tax is where cheap systems fall down. You need the right tax system for your country (sales tax, VAT or GST), the option to price items tax-inclusive or tax-exclusive, and more than one rate if you sell items taxed differently. You also want a tax summary report your accountant can use without retyping anything.",
      },
      {
        type: "p",
        text: "In India, check that GST is split into CGST and SGST, or IGST, and that your GSTIN prints on the bill. In the UK and EU, check that your VAT number appears on receipts.",
      },
      { type: "h3", text: "4. How deep is the inventory?" },
      {
        type: "p",
        text: "“Inventory” can mean anything from a stock number per item to full purchasing. List what you really need: low-stock alerts, receiving deliveries, stocktakes, a reason for every adjustment, supplier lists, variants such as size and colour, and bundles or recipes that use up components. Also check how you get your products in. Typing 800 items by hand is a weekend gone, so look for CSV or spreadsheet import with a preview.",
      },
      { type: "h3", text: "5. Receipts and printing" },
      {
        type: "p",
        text: "Find out whether you can print, share a receipt as a PDF by WhatsApp or email, reprint an old receipt, and add your logo and a footer. If your customers pay by UPI or bank transfer, a payment QR at checkout or on the receipt saves time at the counter.",
      },
      { type: "h3", text: "6. Who owns your data?" },
      {
        type: "p",
        text: "Ask where your sales and stock are stored, whether you can export everything to CSV, and what happens if you stop paying. Your sales history is part of your business records. You should be able to take it with you at any time, and keep a backup that you control.",
      },
      { type: "h3", text: "7. What does it really cost?" },
      { type: "p", text: "Add up the full cost for a year, not the headline price:" },
      {
        type: "ul",
        items: [
          "Monthly subscription per device or per location.",
          "Extra modules for inventory, reports or customer accounts.",
          "Hardware you must buy or rent.",
          "Payment processing fees, if the POS ties you to its own card processing.",
          "Your time to set it up and to train staff.",
        ],
      },
      { type: "h3", text: "8. Customers and credit" },
      {
        type: "p",
        text: "If you let regulars buy on credit, run a tab or keep a khata, the POS should track what each customer owes, record part payments and show who is overdue. Price lists for wholesale buyers are useful if you also sell to other shops.",
      },
      { type: "h3", text: "9. Reports you will actually read" },
      {
        type: "p",
        text: "Daily sales, best sellers, profit, payment methods and an end-of-day cash count cover most small shops. A numbered Z report for each day makes it easy to match the till to the bank and hand clean records to your accountant.",
      },
      { type: "h3", text: "10. Fiscal rules in your country" },
      {
        type: "p",
        text: "Some countries require certified cash registers. In Germany, most electronic tills need a certified TSE security module, and in France many businesses must use certified cash software. Rules and exemptions change, so ask your tax adviser before you choose. ScanSell is not a certified fiscal cash register: it has no German TSE and no French NF525 certification.",
      },
      { type: "h3", text: "11. Help and languages" },
      {
        type: "p",
        text: "Check the help available inside the app, and whether your staff can use it in their own language. ScanSell runs in English, Deutsch, Français, हिन्दी, తెలుగు, ಕನ್ನಡ and தமிழ்.",
      },
      { type: "h2", text: "Is a free POS app good enough?" },
      {
        type: "p",
        text: "For one counter and one seller, often yes. The core of a POS (scan, take payment, print a receipt, reduce stock, count the cash) does not need a server or a subscription. Paid systems earn their price when you need several tills sharing stock in real time, staff permissions, an online store connection or built-in card processing.",
      },
      {
        type: "p",
        text: "The honest test is your list from the start of this guide. If none of those paid features is on it, a free app saves you the subscription every single month.",
      },
      { type: "h2", text: "Where ScanSell fits, and where it doesn’t" },
      { type: "p", text: "ScanSell is a good fit if you:" },
      {
        type: "ul",
        items: [
          "Sell from one phone or tablet at a time: a shop counter, stall, van or café.",
          "Want camera or Bluetooth barcode scanning, real stock tracking and receipts on a 58 mm or 80 mm Bluetooth printer.",
          "Need sales tax, VAT or GST handled properly, with tax-inclusive or tax-exclusive prices.",
          "Want a free plan with no time limit, no ads and no sign-up, with your data kept on your own device.",
        ],
      },
      { type: "p", text: "Look elsewhere if you need:" },
      {
        type: "ul",
        items: [
          "Several phones or tills sharing one stock list. ScanSell does not sync between devices.",
          "Card processing inside the POS. ScanSell records card payments, but the payment itself goes through your own card terminal.",
          "Staff accounts with separate permissions, or restaurant table and kitchen features.",
          "A certified fiscal cash register for Germany or France.",
        ],
      },
      { type: "h2", text: "How to test a POS app in one afternoon" },
      {
        type: "ol",
        items: [
          "Install it and set up your country, currency and tax rates.",
          "Import or add 20 of your real products, with their barcodes.",
          "Turn on airplane mode and ring up ten sales, including a discount, a split payment and a refund.",
          "Print or share a receipt and check that every detail on it is correct.",
          "Close the day and compare the cash count and the report with what you sold.",
          "Export the sales to CSV and open them on a computer.",
        ],
      },
      {
        type: "tip",
        title: "Test with your busiest hour in mind",
        text: "Time yourself ringing up a typical basket. If a five-item sale takes longer than counting the change, the app will slow your queue down on a busy day.",
      },
      {
        type: "p",
        text: "If anything in that list is painful, it will be painful every day. Better to find out now than after you have entered your whole stock.",
      },
      { type: "h2", text: "Summary" },
      {
        type: "p",
        text: "Choose a POS system by matching it to how you sell, not by the longest feature list. Check that it works offline, fits your hardware, handles your tax and stock properly, lets you keep and export your data, and costs what you expect over a full year. If you sell from one device and don’t need multi-till sync or built-in card processing, a free Android POS app like ScanSell covers the essentials on its free plan, with optional Pro for reports, backups and imports.",
      },
    ],
    faqs: [
      {
        q: "What is the best free POS app for a small business?",
        a: "The best one is the one that fits how you sell. For a single counter, look for offline selling, barcode scanning, proper tax handling, stock tracking, receipt printing and CSV export. ScanSell covers these on Android, free to start (CSV export is part of Pro) and with no ads. It is not the right choice if you need several tills syncing or built-in card processing.",
      },
      {
        q: "Do I need special hardware for a POS system?",
        a: "Not always. Many small businesses run a POS app on an Android phone or tablet they already own. Add a Bluetooth receipt printer or an external barcode scanner only if you need one.",
      },
      {
        q: "Can a POS app work without internet?",
        a: "Some can and some can’t, so test it in airplane mode before you commit. ScanSell works fully offline: selling, stock, receipts and reports all run on the device.",
      },
      {
        q: "Does a POS app take card payments?",
        a: "Some POS systems include card processing and many apps do not. ScanSell records the card payment method for your reports, while the payment itself goes through your separate card terminal.",
      },
    ],
    related: [
      "/pos-system-for-small-business",
      "/offline-pos",
      "/features",
      "/inventory-management-app",
      "/receipt-printer-app",
      "/guides/inventory-management-for-small-shops",
    ],
  },
  {
    slug: "set-up-a-till-for-a-market-stall",
    title: "How to Set Up a Till for a Market Stall",
    description:
      "How to set up a till for a market stall: float, prices, product list, card payments, receipts, end-of-day cash count and keeping your phone charged.",
    keywords: [
      "how to set up a till for a market stall",
      "market stall till",
      "market stall card payments",
      "market stall epos",
      "till app uk",
      "market trader pos",
    ],
    h1: "How to set up a till for a market stall",
    excerpt:
      "A practical guide for market traders: your product list, float, VAT, card payments, receipts, power and a clean end-of-day count, all from a phone.",
    datePublished: "2026-11-11",
    dateModified: "2026-11-11",
    readingMinutes: 6,
    body: [
      {
        type: "p",
        text: "Market trading is fast, outdoor and unpredictable. You might take forty payments in the lunchtime rush and then nothing for an hour. Your till has to keep up with the rush, survive the weather and still tell you at the end of the day exactly what you sold.",
      },
      {
        type: "p",
        text: "Here is how to set up a simple, reliable till for a market stall, food stall or pop-up, using a phone or tablet, a card reader and, if you want one, a small receipt printer.",
      },
      { type: "h2", text: "What a market stall till actually needs" },
      {
        type: "ul",
        items: [
          "A quick way to ring up sales: big buttons for your best sellers, or a barcode scan.",
          "A way to take cash and card, and to record which was which.",
          "Receipts when customers ask for them.",
          "An accurate count of what you sold and what money you should have.",
          "Something that keeps working when the 4G signal drops.",
        ],
      },
      {
        type: "p",
        text: "A full EPOS terminal is overkill for most stalls. An Android phone with a till app does all of the above, and it fits in your apron pocket.",
      },
      { type: "h2", text: "Step 1: Build your product list before market day" },
      {
        type: "p",
        text: "Don’t set up your till at the pitch. Enter your products at home the night before: name, price, a category and a colour so you can spot them quickly on the screen. If your products already have barcodes, scan them in. If you have a long list, put it in a spreadsheet and import it as a CSV file.",
      },
      {
        type: "p",
        text: "Keep it short. For a food stall, ten to twenty items is plenty. For crafts or second-hand goods with one-off prices, use a Quick Sale and type the price at the till.",
      },
      {
        type: "tip",
        title: "Variants save screen space",
        text: "If you sell the same item in sizes or flavours, set it up as one product with variants instead of five separate buttons.",
      },
      { type: "h2", text: "Step 2: Get your prices and VAT right" },
      {
        type: "p",
        text: "Many market traders are not VAT registered. If you are not, sell with no VAT and keep it simple. If you are VAT registered, set your VAT rate in the till and use tax-inclusive prices, so the price on your sign is the price at the till and the VAT is worked out for you.",
      },
      {
        type: "p",
        text: "Not sure whether you need to register? Check the current VAT registration threshold on GOV.UK or ask your accountant. It can change, and it depends on your total taxable turnover, not just the stall.",
      },
      {
        type: "p",
        text: "Round prices make change quicker. Pricing at £3 and £5 instead of £2.85 and £4.95 speeds up every cash sale in a queue.",
      },
      { type: "h2", text: "Step 3: Sort out your float" },
      {
        type: "p",
        text: "Your float is the cash you start the day with so you can give change. A common starting point is £50 to £100 in coins and small notes, but it depends on your prices. Write down the amount, and record it in the till at the start of trading so your end-of-day count starts from the right number.",
      },
      {
        type: "ul",
        items: [
          "Plenty of £1 and £2 coins, and a few 50p pieces if your prices need them.",
          "£5 and £10 notes for change from £20s.",
          "A separate pouch or cash box, never your own wallet.",
        ],
      },
      { type: "h2", text: "Step 4: Taking card payments at a market stall" },
      {
        type: "p",
        text: "Most customers now pay by card or phone, so you need a card reader. Card readers are separate devices from a payment provider, usually paired with your phone and charged per transaction. Compare the fees, check whether the reader needs a mobile signal, and ask what happens when it has none.",
      },
      {
        type: "p",
        text: "Your till app and your card reader do different jobs. The card reader takes the money. The till records the sale, the items and the payment method. In ScanSell you ring up the items, choose Card as the payment method, take the payment on your reader and complete the sale. At the end of the day, the card total in your report should match what your card provider shows.",
      },
      {
        type: "tip",
        title: "Match card totals every market day",
        text: "If your reader stores payments while the signal is down and sends them later, your till’s card total is the record to check them against. Small differences are easier to spot on the day than a month later.",
      },
      { type: "h2", text: "Step 5: Receipts" },
      {
        type: "p",
        text: "Most market customers don’t want a paper receipt, but some do, especially for gifts or business purchases. You have two options:",
      },
      {
        type: "ul",
        items: [
          "A small Bluetooth thermal printer, 58 mm wide, that pairs with your phone and prints in a second or two.",
          "A digital receipt: share it as a PDF by WhatsApp, email or any messaging app straight from the sale.",
        ],
      },
      {
        type: "p",
        text: "If you print, add your stall name, phone number and a short footer, such as your social media handle or your next market date. Customers keep receipts, and that is free advertising.",
      },
      { type: "h2", text: "Step 6: Power, signal and weather" },
      {
        type: "ul",
        items: [
          "Charge your phone, card reader and printer fully the night before, and bring a power bank.",
          "Turn the screen brightness down a little and close apps you don’t need.",
          "Use a till that works offline, so a weak signal never stops you selling.",
          "Keep the phone in a clear pouch or under the table cover when it rains.",
          "Turn on an app lock with a PIN or fingerprint in case someone picks the phone up.",
        ],
      },
      { type: "h2", text: "Step 7: Close the day properly" },
      {
        type: "p",
        text: "When you pack up, count the cash before you leave the pitch. Compare it with what the till says you should have: your float plus cash sales, minus any cash you paid out during the day.",
      },
      {
        type: "p",
        text: "Paid your pitch fee or bought ice from the till? Record it as a pay-out, so the till knows the cash went out. Then close the day. A numbered Z report for each market day gives you a tidy record for your bookkeeping and your tax return.",
      },
      {
        type: "p",
        text: "Look at your best sellers too. After a few markets you will know what to bring more of and what to leave at home.",
      },
      { type: "h2", text: "Your market-day checklist" },
      {
        type: "ul",
        items: [
          "Products and prices up to date in the till.",
          "Phone, card reader and printer charged; power bank packed.",
          "Float counted and recorded.",
          "Receipt paper loaded, plus a spare roll.",
          "Price signs match the prices in the till.",
          "End of day: cash counted, pay-outs recorded, Z report saved.",
        ],
      },
      { type: "h2", text: "Setting up a market stall till in ScanSell" },
      {
        type: "ol",
        items: [
          "Install ScanSell POS from Google Play. There is no sign-up.",
          "Choose United Kingdom, so the till uses pounds, VAT and UK date formats.",
          "Enter your stall name, contact details and, if you have one, your VAT number.",
          "Add your products with colours and categories, scan their barcodes, or import a CSV file.",
          "Pair a 58 mm or 80 mm Bluetooth receipt printer if you want paper receipts.",
          "Ring up a few test sales with cash and card, then close the day to see your Z report.",
        ],
      },
      {
        type: "p",
        text: "Everything runs on your phone, so it keeps working with no signal. Make an encrypted backup now and then and save the file somewhere safe, such as Google Drive, so a lost phone doesn’t mean lost records.",
      },
      { type: "h2", text: "Summary" },
      {
        type: "p",
        text: "A good market stall till is fast, works offline and makes the end-of-day count easy. Set up your products at home, keep prices simple, start with a counted float, use a separate card reader for card payments, and record every sale and pay-out in your till. Close each day with a cash count and a Z report, and you will always know where you stand.",
      },
    ],
    faqs: [
      {
        q: "What is the best till for a market stall?",
        a: "For most stalls, an Android phone with a till app is enough: it is portable, fast and cheap. Look for one that works offline, handles VAT if you are registered and gives you an end-of-day report. ScanSell does this for free.",
      },
      {
        q: "How do I take card payments at a market stall?",
        a: "Use a separate card reader from a payment provider, paired with your phone. Record each sale in your till app with Card as the payment method so your totals match the provider’s report. ScanSell records card payments but does not process them.",
      },
      {
        q: "Do I need to give receipts at a market stall?",
        a: "Many customers don’t want one, but you should be able to give one when asked. A small 58 mm Bluetooth printer or a PDF receipt shared by WhatsApp or email both work.",
      },
      {
        q: "How much float should I take to a market?",
        a: "It depends on your prices and how many people pay cash. Many traders start with £50 to £100 in coins and small notes. Record it in your till at the start of the day so the end-of-day count is accurate.",
      },
    ],
    related: [
      "/industries/market-stall-pos",
      "/epos-till-system",
      "/receipt-printer-app",
      "/offline-pos",
      "/guides/print-receipts-from-android-bluetooth-printer",
    ],
  },
  {
    slug: "make-a-gst-invoice-on-your-phone",
    title: "How to Make a GST Invoice on Your Phone",
    description:
      "How to make a GST invoice on your phone: the usual GST bill format, CGST, SGST and IGST explained simply, and step-by-step setup in a free billing app.",
    keywords: [
      "how to make gst invoice on phone",
      "gst bill format",
      "gst billing app",
      "gst invoice format",
      "cgst sgst igst",
      "billing app for shop",
    ],
    h1: "How to make a GST invoice (GST bill) on your phone",
    excerpt:
      "What a GST invoice usually contains, CGST, SGST and IGST in plain words, and how to set up a free billing app to make GST bills from your phone.",
    datePublished: "2026-11-11",
    dateModified: "2026-11-11",
    readingMinutes: 6,
    body: [
      {
        type: "p",
        text: "If you run a kirana store, a medical shop, a hardware shop or any small business registered under GST, you need to give proper bills. You don’t need a computer for that. A phone, a billing app and, if you like, a small Bluetooth printer are enough to make a clean GST invoice in seconds.",
      },
      {
        type: "p",
        text: "This guide explains what a GST invoice usually contains, how CGST, SGST and IGST work in simple terms, and how to set up a free billing app to make GST bills on your phone.",
      },
      {
        type: "tip",
        title: "Check the current rules",
        text: "GST rules, rates and invoice requirements change from time to time and depend on your business. Use this guide to understand the basics, and confirm the details for your shop with your CA or on the official GST portal.",
      },
      { type: "h2", text: "What a GST invoice usually contains" },
      {
        type: "p",
        text: "A tax invoice under GST generally includes the details below. Not every field applies to every sale. A retail bill to a walk-in customer, for example, needs fewer buyer details than a bill to another registered business.",
      },
      {
        type: "ul",
        items: [
          "Your business name, address and GSTIN.",
          "A unique invoice number in one continuous series for the financial year, and the invoice date.",
          "The customer’s name and address, and their GSTIN if they are a registered business.",
          "The place of supply (the state), where required. It decides whether CGST and SGST or IGST applies.",
          "For each item: description, quantity, unit, rate and taxable value.",
          "The HSN code for goods or SAC code for services, where your turnover or the type of sale requires it.",
          "The GST rate and amount, shown as CGST and SGST, or as IGST.",
          "Any discount, and the invoice total.",
          "A signature or digital signature of the supplier or an authorised person, where required.",
        ],
      },
      {
        type: "p",
        text: "Your CA can tell you which of these apply to you, for example whether you need HSN codes on retail bills and how many digits.",
      },
      { type: "h2", text: "Tax invoice or bill of supply?" },
      {
        type: "p",
        text: "Registered businesses that charge GST issue a tax invoice. Businesses under the composition scheme generally cannot collect GST from customers and issue a bill of supply instead. If you are on the composition scheme, ask your CA what your bill must say before you set up any billing app.",
      },
      { type: "h2", text: "CGST, SGST and IGST in plain words" },
      { type: "p", text: "GST on a sale is split depending on where the buyer is:" },
      {
        type: "ul",
        items: [
          "Sale within your own state: the GST is split equally into CGST (central) and SGST (state), or UTGST in a union territory.",
          "Sale to another state: the whole GST is charged as IGST (integrated).",
        ],
      },
      {
        type: "p",
        text: "Here is an example with made-up numbers. Say an item’s taxable value is ₹1,000 and its GST rate is 18%. This is an example only; check the rate for your own items.",
      },
      {
        type: "ul",
        items: [
          "Within your state: CGST 9% = ₹90 and SGST 9% = ₹90. Total ₹1,180.",
          "To another state: IGST 18% = ₹180. Total ₹1,180.",
        ],
      },
      {
        type: "p",
        text: "The customer pays the same total either way. What changes is how the tax is shown on the bill and in your returns. Most counter sales at a shop happen within the same state, so most retail bills show CGST and SGST.",
      },
      { type: "h2", text: "Tax-inclusive or tax-exclusive prices" },
      {
        type: "p",
        text: "Most shops sell at a price that already includes GST, such as the MRP. In that case the billing app works backwards to find the taxable value. For an item sold at ₹118 with 18% GST included, the taxable value is ₹100 and the GST is ₹18, shown as ₹9 CGST and ₹9 SGST.",
      },
      {
        type: "p",
        text: "Wholesalers and service businesses often quote prices before tax and add GST on top. A good GST billing app lets you choose either way, so the bill matches how you actually price.",
      },
      { type: "h2", text: "Keep your bills in one clean series" },
      {
        type: "p",
        text: "Invoice numbers should run in one continuous series without gaps or repeats. That is hard with a paper bill book and easy with an app. The other rule of thumb: never tear up or overwrite a bill. If a bill is wrong, cancel it properly or issue a correction.",
      },
      {
        type: "p",
        text: "ScanSell saves every sale as a permanent record. Mistakes are corrected with a refund or a void that is saved as a new record, so your history always adds up.",
      },
      { type: "h2", text: "How to set up ScanSell for GST billing" },
      {
        type: "ol",
        items: [
          "Install ScanSell POS from Google Play. It is free, has no ads, and you don’t need to sign up.",
          "Choose India as your country. The app sets the rupee, GST and the Indian date format.",
          "Enter your shop name, address, phone number and GSTIN, so they print on every bill.",
          "Set up your GST rates and tax groups, using the rates your CA has confirmed for your items.",
          "Choose whether your prices include GST (most shops) or exclude it (many wholesalers).",
          "Add your products: scan barcodes with the camera, import a CSV file, or import from a Google Sheet.",
          "Pair a 58 mm or 80 mm Bluetooth thermal printer, or plan to share bills as PDF on WhatsApp.",
          "Add your UPI QR code with QR Pay so customers can scan and pay at the counter.",
        ],
      },
      {
        type: "p",
        text: "Before you bill real customers, make a test sale and check the printed bill line by line against what your CA expects to see.",
      },
      { type: "h2", text: "Making a GST bill at the counter" },
      {
        type: "ol",
        items: [
          "Scan each item, or search by name. Use Quick Sale for loose items without a barcode.",
          "Change quantities and add a discount if needed.",
          "Choose the payment: cash, UPI, card, a split payment, or credit for a regular customer.",
          "Review the bill, then save the sale.",
          "Print the bill on your Bluetooth printer, or share it as a PDF on WhatsApp.",
        ],
      },
      {
        type: "p",
        text: "The app calculates the GST and shows it on the bill as CGST and SGST, or IGST. Because it works offline, billing doesn’t stop when the internet does. With QR Pay, remember that the app cannot see whether the UPI money arrived, so check your UPI app before the customer leaves.",
      },
      { type: "h2", text: "Credit customers and khata" },
      {
        type: "p",
        text: "Many shops give regular customers credit. Instead of a paper khata, add the customer in the app and choose credit as the payment. ScanSell keeps a ledger for each customer, records part payments and shows a list of open and overdue dues.",
      },
      { type: "h2", text: "Reports for your CA and your GST returns" },
      {
        type: "p",
        text: "At the end of the day, close the till with a cash count. Each closing gets a numbered Z report. For your returns, the tax summary report shows your sales and the GST collected for any period, and you can export sales to CSV or PDF to send to your CA.",
      },
      {
        type: "p",
        text: "Keep an encrypted backup of your data. Save the backup file to Google Drive or another safe place, so a lost or broken phone doesn’t take your records with it.",
      },
      { type: "h2", text: "What a phone billing app does not do" },
      {
        type: "p",
        text: "Be clear about the limits. ScanSell makes GST bills and keeps your sales records, but:",
      },
      {
        type: "ul",
        items: [
          "It does not file GST returns or connect to the GST portal.",
          "It does not generate e-invoices with an IRN. If your business must issue e-invoices, use a system that supports them for those invoices.",
          "It does not decide your GST rates or HSN codes. Those come from your CA.",
        ],
      },
      { type: "h2", text: "Summary" },
      {
        type: "p",
        text: "A proper GST invoice shows who sold what, to whom, when, for how much, and how much GST was charged, split into CGST and SGST or IGST. With a GST billing app on your phone, you set this up once: your GSTIN, your rates and your products. After that, every bill is calculated the same way and saved. Confirm the details with your CA, make a test bill, and you are ready to bill from the counter.",
      },
    ],
    faqs: [
      {
        q: "Can I make a GST invoice on my phone?",
        a: "Yes. A GST billing app on an Android phone can make bills with your GSTIN, item details and the GST shown as CGST and SGST or IGST. You can print them on a Bluetooth printer or share them as PDF on WhatsApp.",
      },
      {
        q: "What is the difference between CGST, SGST and IGST?",
        a: "For a sale within your state, GST is split equally into CGST and SGST. For a sale to another state, the full GST is charged as IGST. The total tax is the same; only how it is shown and reported changes.",
      },
      {
        q: "Is the HSN code mandatory on a GST invoice?",
        a: "It depends on your turnover and the type of supply, and the rules have changed over time. Ask your CA or check the GST portal for what applies to your business.",
      },
      {
        q: "Does ScanSell generate e-invoices with an IRN?",
        a: "No. ScanSell makes GST bills and keeps your sales records, but it does not connect to the GST portal or generate e-invoices with an IRN.",
      },
      {
        q: "Is ScanSell free for GST billing?",
        a: "Yes, to start. Selling, scanning, stock, customers, receipts and printing are free with no time limit and no ads. An optional ScanSell Pro plan, bought in the app as a monthly or yearly subscription or a one-time Lifetime purchase, adds full reports, end-of-day closing, product imports, exports, encrypted backups, barcode labels and receipt branding.",
      },
    ],
    related: [
      "/billing-app",
      "/industries/kirana-store-billing",
      "/receipt-printer-app",
      "/barcode-scanner-pos",
      "/guides/print-receipts-from-android-bluetooth-printer",
    ],
  },
];

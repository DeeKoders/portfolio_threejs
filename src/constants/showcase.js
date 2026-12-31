// Content for the projects that have their own page. Every claim comes from the
// project's PDF. Imports nothing, so the Node tests can load it.

const TAG_COLORS = [
  "blue-text-gradient",
  "green-text-gradient",
  "pink-text-gradient",
  "orange-text-gradient",
];

const tags = (...names) =>
  names.map((name, i) => ({ name, color: TAG_COLORS[i % TAG_COLORS.length] }));

const image = (project, slug, file, caption) => ({
  src: `/showcase/${slug}/${file}`,
  alt: `${project}: ${caption}`,
  caption,
});

const points = (pairs) => pairs.map(([title, text]) => ({ title, text }));

const cookpitImage = (file, caption) =>
  image("Cookpit", "cookpit", file, caption);
const labImage = (file, caption) =>
  image("LabReceipt", "labreceipt", file, caption);
const sprintImage = (file, caption) =>
  image("SprintYard", "sprintyard", file, caption);
const gymImage = (file, caption) =>
  image("Gym Manager", "gym-manager", file, caption);
const posImage = (file, caption) =>
  image("Restaurant POS", "restaurant-pos", file, caption);
const kharchaImage = (file, caption) =>
  image("Kharcha Warcha", "kharcha-warcha", file, caption);

export const showcase = [
  {
    slug: "sprintyard",
    name: "SprintYard",
    platform: "Self-hosted web app",
    tagline: "Jira work, quick issue capture and AI-drafted tickets a person approves",
    summary:
      "A self-hosted engineering workspace: your Jira work, quick bug capture, and AI-drafted tickets grounded in your code that a person approves.",
    tags: tags("react", "typescript", "express", "postgresql"),
    hero: sprintImage("hero.png", "Reviewing an AI-drafted ticket"),
    overview:
      "SprintYard is a self-hosted engineering operations workspace for developers, QA engineers and leads. It sits on top of Jira, GitHub and Azure DevOps and brings three daily jobs into one place: working through your tickets, capturing a bug or idea in seconds, and turning a report into a structured ticket grounded in your code and ticket history. Nothing reaches Jira without a person's approval.",
    features: points([
      ["My tickets", "Assigned and all-ticket views with search, filters and sorting, and only the status changes Jira allows."],
      ["Capture drafts", "Press C, describe the issue, attach files and link reference tickets."],
      ["AI ticket generation", "Anthropic, OpenAI or Gemini run in the background with visible stages, on each member's own key."],
      ["Provenance and verification", "Statements are labelled by source. File paths and ticket keys the model was never given are removed."],
      ["Review and approval", "Edit, regenerate one section or restore a version, then approve and create the Jira issue once."],
      ["Starting briefs", "A private head start on a ticket: where to look, tests, past work, questions and risks."],
    ]),
    gallery: [
      sprintImage("overview.png", "Overview dashboard"),
      sprintImage("my-tickets.png", "My tickets"),
      sprintImage("capture.png", "Capturing an issue"),
      sprintImage("verification.png", "Unverified references removed"),
      sprintImage("approval.png", "Approve and create in Jira"),
      sprintImage("starting-brief.png", "Starting brief for a ticket"),
    ],
    underTheHood: points([
      ["Modular monolith", "A React 19 app and an Express 5 API in TypeScript, with PostgreSQL holding both the data and the job queue."],
      ["Secrets and access", "Keys are encrypted with AES-256-GCM, passwords hashed with scrypt, and workspace membership checked on every request."],
      ["Guarded AI", "Repository access is read-only, the model has no tools, and secrets are redacted."],
      ["Tested", "291 tests and 11 browser journeys passing in a local run on 14 December 2026."],
    ]),
    pdf: "/showcase/sprintyard/SprintYard-Product-Showcase.pdf",
  },
  {
    slug: "kharcha-warcha",
    name: "Kharcha Warcha",
    platform: "Android app",
    tagline: "Daily spending and the shopping list, written the way you would in a chat",
    summary:
      "A personal Android app for daily spending and the shopping list: type \"chai 150\" and it becomes an entry, tick an item and it becomes spending.",
    tags: tags("expo", "react-native", "typescript", "supabase"),
    hero: kharchaImage("hero.png", "Spending, shopping list and monthly summary in the dark theme"),
    overview:
      "Kharcha Warcha is a personal Android app for two things that usually end up in chats and notes: what was spent, and what still has to be bought. Both are typed as short lines. Ticking something off the shopping list and entering its price turns it into spending, so nothing is written twice. The data sits in the person's own Supabase project, with no custom server.",
    features: points([
      ["One line is enough", "\"chai 150, roti 40\" becomes two entries, with no form and no category to pick first."],
      ["A list that becomes spending", "Tick an item, enter what it cost, and it moves to the spending list by itself."],
      ["Categories that learn", "The app reuses the category from last time, then looks for common words in Urdu and English."],
      ["A clear month", "Total, categories, days, the last six months, and estimates against actual prices."],
      ["Search and filters", "Find entries by word, period, category and payment method, with the total of the result."],
      ["Yours to take along", "Export everything as JSON or the entries as CSV, and delete the account from inside the app."],
    ]),
    gallery: [
      kharchaImage("quick-entry.png", "Two entries from one line"),
      kharchaImage("buying-item.png", "Entering the price of a bought item"),
      kharchaImage("monthly-summary.png", "Monthly summary by category"),
      kharchaImage("six-months.png", "Estimates and the last six months"),
      kharchaImage("search.png", "Searching old entries"),
      kharchaImage("offline.png", "Reading saved data offline"),
    ],
    underTheHood: points([
      ["No server to look after", "An Expo and React Native app talks to Supabase directly, and row level security on all five tables keeps each person's data apart."],
      ["Nothing saved twice", "Every record gets its identity on the phone, so a retry after a lost connection sends the same one. New entries do need a connection."],
      ["Rules in the database", "A purchase and its bought item are stored in one transaction, and amounts are whole paisa, never drifting decimals."],
      ["Tested", "21 unit tests and 21 database tests passing in a local run on 30 December 2026. The screenshots come from an Android emulator with made-up data."],
    ]),
    pdf: "/showcase/kharcha-warcha/KharchaWarcha-Product-Showcase.pdf",
  },
  {
    slug: "restaurant-pos",
    name: "Restaurant POS",
    platform: "Google Apps Script web app",
    tagline: "Orders, payments and daily figures, kept in the restaurant's own Google account",
    summary:
      "Orders, payments and daily figures for one restaurant, on a phone, tablet or counter screen, with no paid service or rented server behind it.",
    tags: tags("apps-script", "google-sheets", "javascript", "mobile-first"),
    hero: posImage("hero.png", "Taking an order at the counter"),
    overview:
      "Restaurant POS is a mobile-first app for one restaurant in Pakistan. Cashiers and waiters take orders and payments on a phone, a tablet or the counter screen, and the owner sees sales, expenses, menu and staff in the same app. It runs on Google Apps Script and keeps everything in a Google Sheet that belongs to the restaurant, with no paid service behind it.",
    features: points([
      ["Orders in a few taps", "Dine-in, takeaway and delivery, with the total and the main button always in view."],
      ["One next step", "Start preparing, Mark ready and Complete order sit under each order in the list."],
      ["Completed does not mean paid", "Progress and payment are separate, and finished orders that still owe money have their own list."],
      ["Menu and expenses", "Prices, a sold-out switch and archiving, plus expenses that are voided with a reason and never deleted."],
      ["Reports and downloads", "Day, week, month or your own dates, by payment method and order type, and as CSV files."],
      ["Staff accounts", "Each person has a username and PIN, with lockouts, instant deactivation and an activity log."],
    ]),
    gallery: [
      posImage("home.png", "Home during a busy evening"),
      posImage("open-orders.png", "Open orders"),
      posImage("take-payment.png", "Taking a payment"),
      posImage("menu.png", "Menu with a sold-out item"),
      posImage("daily-report.png", "Daily report"),
      posImage("phone-order.png", "Reviewing an order on a phone"),
    ],
    underTheHood: points([
      ["A sheet used carefully", "One file touches the spreadsheet. Saves take a lock and write a journal, so an interrupted save is finished later."],
      ["No double orders", "Each order carries a request key, so tapping again after a lost connection finds the same order."],
      ["The server decides", "Prices, totals, discount limits and roles are checked on the server for every request, and PINs are hashed with salted PBKDF2."],
      ["Tested", "146 automated tests and 33 browser tests passing in a local run on 30 December 2026. The screenshots come from the real app code on a simulated Google runtime, not on Google's servers."],
    ]),
    pdf: "/showcase/restaurant-pos/RestaurantPOS-Product-Showcase.pdf",
  },
  {
    slug: "gym-manager",
    name: "Gym Manager",
    platform: "Google Apps Script web app",
    tagline: "Members, memberships and monthly fees, kept in the gym's own Google account",
    summary:
      "A member, membership and monthly-fee system for a gym that runs entirely inside the owner's own Google account, at no monthly cost.",
    tags: tags("apps-script", "sheets", "drive", "javascript"),
    hero: gymImage("hero.png", "Collecting overdue fees"),
    overview:
      "Gym Manager is a member, membership and monthly-fee system for a single gym owner. It is built on Google Apps Script, with Google Sheets as the database and Google Drive for backups, and a plain HTML, CSS and JavaScript front end. There are no servers, no paid services and no third-party libraries, so each gym runs it in its own Google account at no monthly cost.",
    features: points([
      ["Dashboard", "Six live tiles, overdue fees, memberships ending soon and recent sign-ups, recalculated on every visit."],
      ["Members and memberships", "Search, filters and paging. Terms of 1 to 36 months, renewals and cancellation, with members archived rather than deleted."],
      ["Fee collection", "Full or part payments in cash or bank transfer, an invoice for each month of a term, and numbered printable receipts."],
      ["Safeguards", "Reversals need a written reason, and invoice cancellation and one-time payment keys protect the books."],
      ["WhatsApp reminders", "One-click links with the message already typed in. The app never sends anything by itself."],
      ["Reports and backups", "Collection, pending-fee and membership reports with CSV export, plus verified nightly backups to Drive."],
    ]),
    gallery: [
      gymImage("dashboard.png", "Dashboard"),
      gymImage("members.png", "Members list"),
      gymImage("member-profile.png", "Member profile"),
      gymImage("receipt.png", "Payment receipt"),
      gymImage("collection-report.png", "Collection report"),
      gymImage("pending-fees.png", "Pending fees report"),
    ],
    underTheHood: points([
      ["Zero dependencies", "About 3,400 lines of backend and 2,400 of front end, with no npm package, no CDN and no external request."],
      ["Money done carefully", "Amounts are stored as whole paisa, never floating point, and a membership's status is worked out from its dates instead of being stored."],
      ["Security", "Passwords are hashed with salted PBKDF2, sessions expire, sign-in locks out after repeated failures and output is escaped."],
      ["Tested", "316 automated tests pass. The screenshots come from the real front end running against local simulations of Sheets and Drive; it has not yet run in real Apps Script."],
    ]),
    pdf: "/showcase/gym-manager/GymManager-Product-Showcase.pdf",
  },
  {
    slug: "cookpit",
    name: "Cookpit",
    platform: "Web app",
    tagline: "Restaurant management that keeps working offline",
    summary:
      "Restaurant management that keeps selling when the internet drops: till, stock, purchasing, reports and staff permissions for one or many branches.",
    tags: tags("react", "cloudflare", "supabase", "offline-first"),
    hero: cookpitImage("hero.jpg", "Building an order at the till"),
    overview:
      "Cookpit is a restaurant management system for businesses with one or many branches. It covers the till, orders, reservations, menu and recipes, stock, purchasing, expenses, reports, staff permissions and an audit trail. It installs as an app from the browser and keeps selling when the internet drops.",
    features: points([
      ["Point of sale", "Dine-in, takeaway and delivery with variants, discounts, split payment and receipts."],
      ["Offline-first selling", "Sales are saved on the device first and sync when the connection returns. Clashes are listed for a person to resolve."],
      ["Stock and recipes", "Versioned recipes and a stock ledger with valuation, wastage and adjustments."],
      ["Purchasing and suppliers", "Purchase orders, receiving, supplier statements and payments."],
      ["Reports", "Twelve reports with a date range, branch filter and CSV export."],
      ["Roles and audit", "Built-in and custom roles, branch access and an audit log that cannot be edited."],
    ]),
    gallery: [
      cookpitImage("dashboard.jpg", "Dashboard"),
      cookpitImage("offline-till.jpg", "Selling with no connection"),
      cookpitImage("sync-queue.jpg", "Changes waiting to sync"),
      cookpitImage("reservations.jpg", "Open reservations"),
      cookpitImage("stock.jpg", "Stock levels and valuation"),
      cookpitImage("daily-sales.jpg", "Daily sales report"),
    ],
    underTheHood: points([
      ["Data on the device", "A React web app stores data locally, so the till, orders, reservations and expenses work offline."],
      ["API and database", "An API on Cloudflare Workers with a Supabase PostgreSQL database."],
      ["Isolated restaurants", "Every restaurant's data is isolated by rules inside the database."],
      ["Append-only records", "Stock movements and the audit log can only be added to, never rewritten."],
    ]),
    pdf: "/showcase/cookpit/Cookpit-Feature-Guide.pdf",
  },
  {
    slug: "labreceipt",
    name: "LabReceipt",
    platform: "Windows desktop app",
    tagline: "Receipts, results and printed reports for a diagnostic laboratory",
    summary:
      "Receipts, test results and printed reports for a diagnostic lab, in one Windows program that needs no server or internet.",
    tags: tags("c#", ".net", "winforms", "sqlite"),
    hero: labImage("hero.png", "New receipt with live preview"),
    overview:
      "LabReceipt is the desk system of a small diagnostic laboratory. Reception writes and prints a receipt for each patient, and technicians type test results into a report template and print it on the lab's letterhead. Everything is kept in a local SQLite database, so it runs on one Windows PC with no server and no internet connection.",
    features: points([
      ["Receipts with live preview", "Patient, tests and payment on one screen, with the exact receipt text beside it. F9 saves and prints."],
      ["Billing that adds up", "Discount as a percentage or amount, one-click Paid in full, and a balance that is always worked out."],
      ["Result entry from templates", "A template becomes a typing form with text, number and pick-list rows and a live page preview."],
      ["123 report templates", "Start from the lab's own Word reports, a blank sheet or a copy of another test."],
      ["Every print is tracked", "Saved result versions, who printed what and when, and a Reprint needed flag."],
      ["History and daily totals", "Search any invoice, reprint or cancel it, and see the day's money and reports still owed."],
    ]),
    gallery: [
      labImage("reports-queue.png", "Reports queue"),
      labImage("result-entry.png", "Result entry"),
      labImage("daily-summary.png", "Daily summary"),
      labImage("template-editor.png", "Template editor"),
      labImage("template-library.png", "Template library"),
      labImage("printed-report.png", "Printed report on letterhead"),
    ],
    underTheHood: points([
      ["Layered design", "A Windows Forms shell over a .NET Standard 2.0 core with no UI dependency."],
      ["Screen matches paper", "The preview and the printer are fed by the same layout code."],
      ["Safe upgrades", "A versioned database is backed up before any upgrade, which stops if the copy fails."],
      ["Tested", "163 xUnit test methods cover billing, layout, templates, stores and upgrades."],
    ]),
    pdf: "/showcase/labreceipt/LabReceipt-Product-Showcase.pdf",
  },
];

export const findProject = (slug) => showcase.find((p) => p.slug === slug);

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

export const showcase = [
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

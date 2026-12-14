# Project Detail Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Cookpit and LabReceipt to the portfolio, each with a dedicated page and a button that opens its full PDF.

**Architecture:** All content for the two projects lives in one plain data module that points at files in `public/showcase/`. One `ProjectDetail` page renders either project at `/projects/:slug`; the home page moves to `/`.

**Tech Stack:** React 18, Vite 4, react-router-dom 6.11 (already installed), Tailwind 3, `node --test`. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-14-project-detail-pages-design.md`

## Global Constraints

- Routes are exactly `/projects/cookpit` and `/projects/labreceipt`.
- Button text is exactly `Explore Entire Product`; it opens the original, unmodified PDF in a new tab.
- The six existing cards keep their behaviour. The two new cards come first and have no GitHub button.
- Content claims come only from the PDFs.
- No new npm dependencies. `npm run lint` is not usable (eslint is not installed); do not add it.
- Work on branch `feat/project-pages`. Commit steps run only if the user has agreed to commits; never push.
- Never `git add` the source folder `src/assets/Project Showcase/`.
- Run `npm ci` once before the first build (`node_modules` is absent). If it fails, report why.

## Review Focus

1. Phone-sized screen: the Projects section, now 8 cards tall, must still appear (Task 3).
2. Unknown address such as `/projects/nope`: goes to the home page, not a blank screen (Tasks 1, 2).
3. Direct open or refresh of a project URL on Vercel: loads the page, not a 404 (Task 2).
4. Browser back from a project page: returns to the Projects section where the visitor was (Task 3).
5. "Show More" on a new card: expands the text without opening the page (Task 3).

---

### Task 1: Showcase files and content data

**Files:**
- Create: `public/showcase/cookpit/*`, `public/showcase/labreceipt/*`, `src/constants/showcase.js`, `tests/showcase.test.js`
- Modify: `package.json` (add script `"test": "node --test tests/*.test.js"`)

**Interfaces:**
- Produces: `showcase: Project[]` and `findProject(slug: string): Project | undefined`, both named exports of `src/constants/showcase.js`.
- `Project = { slug, name, platform, tagline, summary, tags: {name, color}[], hero: Image, overview: string, features: {title, text}[6], gallery: Image[6], underTheHood: {title, text}[4], pdf: string }`
- `Image = { src, alt, caption }`. All `src` and `pdf` values are absolute URL paths starting `/showcase/<slug>/`.
- The module imports nothing (so Node can load it).

- [ ] **Step 1: Write the failing test** in `tests/showcase.test.js`

```js
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, statSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { showcase, findProject } from "../src/constants/showcase.js";

test("both projects exist in order", () => {
  assert.deepEqual(showcase.map((p) => p.slug), ["cookpit", "labreceipt"]);
});

test("unknown slug finds nothing", () => {
  assert.equal(findProject("nope"), undefined);
  assert.equal(findProject("cookpit").name, "Cookpit");
});

test("every page section is filled", () => {
  for (const p of showcase) {
    for (const key of ["name", "platform", "tagline", "summary", "overview"]) assert.ok(p[key], `${p.slug}.${key}`);
    assert.equal(p.features.length, 6);
    assert.equal(p.gallery.length, 6);
    assert.equal(p.underTheHood.length, 4);
    for (const i of [p.hero, ...p.gallery]) assert.ok(i.alt && i.caption, i.src);
  }
});

// Exact-name lookup: Vercel is case-sensitive, macOS is not.
test("every referenced file exists with matching case", () => {
  for (const p of showcase) {
    for (const url of [p.pdf, p.hero.src, ...p.gallery.map((i) => i.src)]) {
      assert.ok(url.startsWith(`/showcase/${p.slug}/`), url);
      const file = join("public", url);
      assert.ok(readdirSync(dirname(file)).includes(basename(file)), url);
      assert.ok(statSync(file).size > 10_000, url);
    }
  }
});
```

- [ ] **Step 2: Run `npm test`.** Expected: FAIL, cannot find `src/constants/showcase.js`.

- [ ] **Step 3: Copy the PDFs** byte for byte from `src/assets/Project Showcase/` to `public/showcase/cookpit/Cookpit-Feature-Guide.pdf` and `public/showcase/labreceipt/LabReceipt-Product-Showcase.pdf`.

- [ ] **Step 4: Extract the Cookpit screenshots** from the PDF with a throwaway Swift script (kept outside the repo). Walk each page's `Resources/XObject`, take the JPEG streams at least 300px wide (`CGPDFStreamCopyData` returns format `.jpegEncoded`), and where a page has a light and a dark one keep the one with the lower mean brightness.

| PDF page | File in `public/showcase/cookpit/` |
|---|---|
| 25 | `hero.jpg` |
| 15 | `dashboard.jpg` |
| 29 | `offline-till.jpg` |
| 32 | `sync-queue.jpg` |
| 42 | `reservations.jpg` |
| 55 | `stock.jpg` |
| 74 | `daily-sales.jpg` |

- [ ] **Step 5: Copy the LabReceipt screenshots** from its `screenshots/` folder. Crop each window shot to the top-left 1010×720 (removes the build server's desktop strip); copy the printed report uncropped.

| Source | File in `public/showcase/labreceipt/` |
|---|---|
| `01-new-receipt.png` | `hero.png` |
| `02-reports.png` | `reports-queue.png` |
| `20-result-entry.png` | `result-entry.png` |
| `04-daily-summary.png` | `daily-summary.png` |
| `21-template-editor.png` | `template-editor.png` |
| `23-template-library.png` | `template-library.png` |
| `printed-reports/sample-letterhead-p1.png` | `printed-report.png` |

Open each output image and confirm it shows the named screen with no desktop strip.

- [ ] **Step 6: Write `src/constants/showcase.js`** with this content. Tag colours cycle `blue-`, `green-`, `pink-`, `orange-text-gradient`. `alt` is `<name>: <caption>`.

**Cookpit** (`cookpit`)
- platform: `Web app`
- tagline: `Restaurant management that keeps working offline`
- summary: `Restaurant management that keeps selling when the internet drops: till, stock, purchasing, reports and staff permissions for one or many branches.`
- tags: `react`, `cloudflare`, `supabase`, `offline-first`
- overview: `Cookpit is a restaurant management system for businesses with one or many branches. It covers the till, orders, reservations, menu and recipes, stock, purchasing, expenses, reports, staff permissions and an audit trail. It installs as an app from the browser and keeps selling when the internet drops.`
- features:
  - `Point of sale`: `Dine-in, takeaway and delivery with variants, discounts, split payment and receipts.`
  - `Offline-first selling`: `Sales are saved on the device first and sync when the connection returns. Clashes are listed for a person to resolve.`
  - `Stock and recipes`: `Versioned recipes and a stock ledger with valuation, wastage and adjustments.`
  - `Purchasing and suppliers`: `Purchase orders, receiving, supplier statements and payments.`
  - `Reports`: `Twelve reports with a date range, branch filter and CSV export.`
  - `Roles and audit`: `Built-in and custom roles, branch access and an audit log that cannot be edited.`
- underTheHood:
  - `Data on the device`: `A React web app stores data locally, so the till, orders, reservations and expenses work offline.`
  - `API and database`: `An API on Cloudflare Workers with a Supabase PostgreSQL database.`
  - `Isolated restaurants`: `Every restaurant's data is isolated by rules inside the database.`
  - `Append-only records`: `Stock movements and the audit log can only be added to, never rewritten.`
- captions: hero `Building an order at the till`; gallery in table order: `Dashboard`, `Selling with no connection`, `Changes waiting to sync`, `Open reservations`, `Stock levels and valuation`, `Daily sales report`

**LabReceipt** (`labreceipt`)
- platform: `Windows desktop app`
- tagline: `Receipts, results and printed reports for a diagnostic laboratory`
- summary: `Receipts, test results and printed reports for a diagnostic lab, in one Windows program that needs no server or internet.`
- tags: `c#`, `.net`, `winforms`, `sqlite`
- overview: `LabReceipt is the desk system of a small diagnostic laboratory. Reception writes and prints a receipt for each patient, and technicians type test results into a report template and print it on the lab's letterhead. Everything is kept in a local SQLite database, so it runs on one Windows PC with no server and no internet connection.`
- features:
  - `Receipts with live preview`: `Patient, tests and payment on one screen, with the exact receipt text beside it. F9 saves and prints.`
  - `Billing that adds up`: `Discount as a percentage or amount, one-click Paid in full, and a balance that is always worked out.`
  - `Result entry from templates`: `A template becomes a typing form with text, number and pick-list rows and a live page preview.`
  - `123 report templates`: `Start from the lab's own Word reports, a blank sheet or a copy of another test.`
  - `Every print is tracked`: `Saved result versions, who printed what and when, and a Reprint needed flag.`
  - `History and daily totals`: `Search any invoice, reprint or cancel it, and see the day's money and reports still owed.`
- underTheHood:
  - `Layered design`: `A Windows Forms shell over a .NET Standard 2.0 core with no UI dependency.`
  - `Screen matches paper`: `The preview and the printer are fed by the same layout code.`
  - `Safe upgrades`: `A versioned database is backed up before any upgrade, which stops if the copy fails.`
  - `Tested`: `163 xUnit test methods cover billing, layout, templates, stores and upgrades.`
- captions: hero `New receipt with live preview`; gallery: `Reports queue`, `Result entry`, `Daily summary`, `Template editor`, `Template library`, `Printed report on letterhead`

Every screenshot uses demonstration data.

- [ ] **Step 7: Run `npm test`.** Expected: 4 pass, 0 fail.

- [ ] **Step 8: Commit** `feat: add Cookpit and LabReceipt showcase content` (`public/showcase`, `src/constants/showcase.js`, `tests`, `package.json`).

---

### Task 2: Routes and the detail page

**Files:**
- Create: `src/components/Home.jsx`, `src/components/ProjectDetail.jsx`, `src/components/Lightbox.jsx`, `vercel.json`, `tests/vercel.test.js`
- Modify: `src/App.jsx`, `src/components/Navbar.jsx`

**Interfaces:**
- Consumes: `findProject(slug)` and the `Project` shape from Task 1.
- Produces: routes `/` and `/projects/:slug`; section anchor `/#works` (the Projects section; `#work` is the Experience section, leave it).
- `Lightbox({ image: Image | null, onClose: () => void })`

- [ ] **Step 1: Write the failing test** in `tests/vercel.test.js`

```js
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("project URLs are served by the app on Vercel", () => {
  const { rewrites } = JSON.parse(readFileSync("vercel.json", "utf8"));
  assert.deepEqual(rewrites, [{ source: "/projects/(.*)", destination: "/index.html" }]);
});
```

- [ ] **Step 2: Run `npm test`.** Expected: FAIL, `vercel.json` missing.

- [ ] **Step 3: Create `vercel.json`** to satisfy it. Run `npm test`. Expected: all pass.

- [ ] **Step 4: Route the app.** `App.jsx` uses `createBrowserRouter` + `RouterProvider`. A root layout renders the `relative z-0 bg-primary` wrapper, `<Navbar />`, `<Outlet />` and `<ScrollRestoration />`. `Home.jsx` holds the current page sections unchanged, minus the Navbar. A `*` route redirects to `/`.

- [ ] **Step 5: Fix the menu links.** In both the desktop and mobile lists of `Navbar.jsx`, section links become `<Link to={`/#${link.id}`}>`; the GitHub link stays an external `<a target="_blank">`.

- [ ] **Step 6: Build `ProjectDetail.jsx`.** Read `slug` with `useParams`; if `findProject` returns nothing, render `<Navigate to="/" replace />`. Set `document.title` to `<name> | Danyal` and restore it on unmount. Container `max-w-7xl mx-auto` with `styles.paddingX`, `pt-28` to clear the fixed navbar. Use the site's existing colours (`bg-tertiary`, `text-secondary`) and `styles.sectionSubText`. In this order:
  1. `← Back to projects`, a `Link` to `/#works`
  2. `name`, `tagline`, `platform`, tags; the PDF button to the right (below on phones)
  3. `hero`, full width
  4. `Overview`
  5. `Key features`: grid, 1 column on phones, 2 from `sm`, 3 from `lg`
  6. `Screenshots`: same grid; each thumbnail is a `<button>` with its caption, `object-contain`, that opens the Lightbox
  7. `Under the hood`: 1 column, 2 from `sm`
  8. The PDF button again

  The PDF button is `<a href={pdf} target="_blank" rel="noopener noreferrer">Explore Entire Product</a>`.

- [ ] **Step 7: Build `Lightbox.jsx`** on a native `<dialog>` opened with `showModal()`. It shows the image and caption; Escape, a Close button and a click on the backdrop call `onClose`; page scrolling is locked while open.

- [ ] **Step 8: Verify.** Run `npm run build` (expected: succeeds), then `npm run dev` and check:
  - `/projects/cookpit` and `/projects/labreceipt` show all eight blocks, with no console errors
  - both PDF buttons open the right PDF in a new tab
  - a thumbnail enlarges; Escape, Close and backdrop all dismiss it
  - `/projects/nope` lands on `/`
  - from a project page, each of About, Work and Contact lands on that section
  - at 390px wide nothing scrolls sideways

  Report any check you could not run.

- [ ] **Step 9: Commit** `feat: add project detail pages`.

---

### Task 3: Cards on the home page

**Files:**
- Modify: `src/constants/index.js` (`projects`), `src/components/Works.jsx`, `src/hoc/SectionWrapper.jsx`

**Interfaces:**
- Consumes: `showcase` from Task 1; route `/projects/:slug` from Task 2.
- Produces: `SectionWrapper(Component, idName, amount = 0.25)`.

- [ ] **Step 1: Add the two cards.** Prepend to `projects`, mapped from `showcase`: `{ slug, name, description: summary, tags, image: hero.src }`, with no `source_code_link`.

- [ ] **Step 2: Make new cards open their page.** In `ProjectCard`, when `slug` is set, the title is a `Link` to `/projects/<slug>` stretched over the card (`after:absolute after:inset-0`, card `relative`), and "Show More" sits above it (`relative z-10`). Render the GitHub overlay only when `source_code_link` is set.

- [ ] **Step 3: Keep the section visible on phones.** `SectionWrapper` takes the `amount` parameter for `viewport.amount`; `Works` passes `0.05`. Without this, 25% of an 8-card column is taller than a phone screen and the section never appears.

- [ ] **Step 4: Verify.** `npm test` and `npm run build` succeed, then in `npm run dev`:
  - at 390×700 the Projects section appears on scrolling to it
  - clicking a new card's image or title opens its page; ctrl/cmd-click opens it in a new tab
  - "Show More" expands without navigating
  - browser back returns to the Projects section
  - an old card behaves as before, GitHub button included

  Report any check you could not run.

- [ ] **Step 5: Commit** `feat: show Cookpit and LabReceipt in Projects`.

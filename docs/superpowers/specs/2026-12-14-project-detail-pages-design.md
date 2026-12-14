# Project detail pages: design

Approved in conversation on 2026-12-14.

## Intent
Show two new projects, Cookpit and LabReceipt, on the portfolio. Each project's PDF
(in `src/assets/Project Showcase/`) is the source for its text and screenshots.

## Goals
- Clicking either new card opens a dedicated page at `/projects/cookpit` or `/projects/labreceipt`.
- The page shows the most important detail; an **Explore Entire Product** button opens the
  complete, original PDF in a new tab.

## Non-goals
- No detail pages for the six existing cards; they stay as they are.
- No redesign of the home page.
- No compression or editing of the PDFs.

## Approaches
- **Real route per project (chosen):** shareable link, working back button, room on phones.
  Needs a Vercel rewrite.
- **Full-screen overlay:** slightly less work, but no link to share and not a dedicated page.

## Page layout (both projects)
1. Back to projects
2. Name, tagline, type (web app / Windows desktop app), tags, Explore Entire Product button
3. Large main screenshot
4. Overview: 2–3 sentences on what it is and who uses it
5. Key features: 6 short points
6. Screenshots: about 6 of the best, click to enlarge
7. Under the hood: how it is built and how it protects data
8. Explore Entire Product button again

## Decisions
- The two new cards come first in the Projects grid.
- No GitHub button on the new cards (no repository links given).
- The top menu links must work from a project page.
- Refreshing or directly opening a project URL must work on Vercel.
- Content claims come only from the PDFs.

## Left to the builder
Which screenshots, exact wording, file locations, image sizes.

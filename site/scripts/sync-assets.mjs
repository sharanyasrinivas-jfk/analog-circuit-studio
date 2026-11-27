// Copies the repository's single source of truth (designs/ and labs/) into
// site/public so the website never needs its own duplicate PDFs or figures.
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const publicDir = resolve(root, "site", "public");
const reportsOut = join(publicDir, "reports");
const figuresOut = join(publicDir, "figures");

await rm(reportsOut, { recursive: true, force: true });
await rm(figuresOut, { recursive: true, force: true });
await mkdir(reportsOut, { recursive: true });
await mkdir(figuresOut, { recursive: true });

// designs/<slug>/report.pdf  ->  public/reports/<slug>.pdf
// designs/<slug>/figures/*   ->  public/figures/<slug>/*
const designsDir = join(root, "designs");
for (const entry of await readdir(designsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const slug = entry.name;
  const report = join(designsDir, slug, "report.pdf");
  if (existsSync(report)) await cp(report, join(reportsOut, `${slug}.pdf`));
  const figures = join(designsDir, slug, "figures");
  if (existsSync(figures)) await cp(figures, join(figuresOut, slug), { recursive: true });
}

// labs/<flow>/*.pdf  ->  public/reports/labs/<flow>/*.pdf
await cp(join(root, "labs"), join(reportsOut, "labs"), {
  recursive: true,
  filter: (src) => !src.endsWith(".md"),
});

console.log("Synced designs and labs into site/public");

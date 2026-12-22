import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const componentDir = path.join(rootDir, "src", "component");
const qicDir = path.join(componentDir, "qic");
const qicHeroTarget = path.join(qicDir, "QicHero.jsx");
const qicHeroLegacy = path.join(componentDir, "QicHero.jsx");

if (fs.existsSync(qicHeroTarget)) {
  console.log("[prepare-component-paths] component/qic already present — skipping");
  process.exit(0);
}

if (!fs.existsSync(qicHeroLegacy)) {
  console.log("[prepare-component-paths] no legacy flat QIC files found — skipping");
  process.exit(0);
}

fs.mkdirSync(qicDir, { recursive: true });

for (const entry of fs.readdirSync(componentDir)) {
  if (!entry.startsWith("Qic") || !entry.endsWith(".jsx")) continue;

  const from = path.join(componentDir, entry);
  const to = path.join(qicDir, entry);
  fs.renameSync(from, to);
  console.log(`[prepare-component-paths] moved ${entry} → qic/${entry}`);
}

const legacyCarDir = path.join(componentDir, "car");
const qicCarDir = path.join(qicDir, "car");

if (fs.existsSync(legacyCarDir) && !fs.existsSync(qicCarDir)) {
  fs.renameSync(legacyCarDir, qicCarDir);
  console.log("[prepare-component-paths] moved car/ → qic/car/");
}

console.log("[prepare-component-paths] legacy layout migrated to component/qic/");

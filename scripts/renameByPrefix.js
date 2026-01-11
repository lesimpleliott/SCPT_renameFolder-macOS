import fs from "fs";
import path from "path";

export function renameByPrefix({
  rootDir = "folders",
  csvFile = "folders.csv",
}) {
  const ROOT_DIR = path.resolve(rootDir);
  const csv = fs.readFileSync(csvFile, "utf8");
  const lines = csv.split("\n").slice(1);

  const rows = lines
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => line.split(";"))
    .filter((cols) => cols.length >= 3);

  const folders = fs.readdirSync(ROOT_DIR);

  for (const [prefix, , newName] of rows) {
    const p = (prefix || "").trim();
    const target = (newName || "").trim();

    if (!p || !target) continue;

    const regex = new RegExp(`^${p}_`);
    const matches = folders.filter((f) => regex.test(f));

    if (matches.length === 1) {
      const currentName = matches[0];

      if (currentName === target) {
        console.log(`ℹ️ [${p}] Déjà correct → ignoré`);
        continue;
      }

      const oldPath = path.join(ROOT_DIR, currentName);
      const newPath = path.join(ROOT_DIR, target);

      if (fs.existsSync(newPath)) {
        console.error(`❌ [${p}] Conflit : "${target}" existe déjà`);
        continue;
      }

      fs.renameSync(oldPath, newPath);
      console.log(`✅ [${p}] "${currentName}" → "${target}"`);
      continue;
    }

    if (matches.length === 0) {
      console.log(`⚠️ [${p}] Aucun dossier trouvé`);
    } else {
      console.log(`⚠️ [${p}] Plusieurs dossiers trouvés, ignoré`);
    }
  }

  console.log("🎉 Terminé (mode PREFIX) !");
}

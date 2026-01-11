import fs from "fs";
import path from "path";

export function renameByName({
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

  for (const [prefix, actualName, newName] of rows) {
    const actual = (actualName || "").trim();
    const target = (newName || "").trim();

    if (!actual || !target) continue;

    const matches = folders.filter((f) => f === actual);

    if (matches.length === 1) {
      const currentName = matches[0];

      if (currentName === target) {
        console.log(`ℹ️ [${(prefix || "").trim()}] Déjà correct → ignoré`);
        continue;
      }

      const oldPath = path.join(ROOT_DIR, currentName);
      const newPath = path.join(ROOT_DIR, target);

      if (fs.existsSync(newPath)) {
        console.error(`❌ [${(prefix || "").trim()}] Conflit : "${target}" existe déjà`);
        continue;
      }

      fs.renameSync(oldPath, newPath);
      console.log(`✅ [${(prefix || "").trim()}] "${currentName}" → "${target}"`);
      continue;
    }

    if (matches.length === 0) {
      console.log(`⚠️ [${(prefix || "").trim()}] Aucun dossier trouvé pour "${actual}"`);
    } else {
      console.log(`⚠️ [${(prefix || "").trim()}] Plusieurs correspondances pour "${actual}", ignoré`);
    }
  }

  console.log("🎉 Terminé (mode NOM) !");
}

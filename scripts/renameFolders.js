import readline from "readline";
import { renameByName } from "./renameByName.js";
import { renameByPrefix } from "./renameByPrefix.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("");
console.log("📂 Renommage de dossiers");
console.log("1 → Détection par ACTUAL FOLDER NAME");
console.log("2 → Détection par PREFIX");
console.log("");

rl.question("Choisis le mode (1 ou 2) : ", (answer) => {
  switch (answer.trim()) {
    case "1":
      console.log("▶ Mode NOM sélectionné");
      renameByName({});
      break;

    case "2":
      console.log("▶ Mode PREFIX sélectionné");
      renameByPrefix({});
      break;

    default:
      console.log("❌ Choix invalide");
  }

  rl.close();
});

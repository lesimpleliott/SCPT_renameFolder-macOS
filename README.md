# RenameFolders

Outil Node.js pour renommer des dossiers à partir d’un fichier CSV.

Le script permet de **renommer des dossiers existants** en fonction de règles définies dans un CSV unique, avec **deux modes de détection** sélectionnables via un mini CLI.

---

## 📁 Structure du projet

```
renameFolders/
├── folders/                # Dossiers à renommer
├── folders.csv             # Fichier CSV de configuration
├── scripts/
│   ├── renameByName.js     # Mode 1 : détection par nom exact
│   ├── renameByPrefix.js    # Mode 2 : détection par préfixe
│   └── renameFolders.js    # CLI (point d’entrée)
├── package.json
└── README.md
```

---

## 📄 Format du fichier CSV

Un **seul fichier CSV**, avec **3 colonnes obligatoires** :

```csv
PREFIX;ACTUAL FOLDER NAME;NEW FOLDER NAME
001;001_teeeeeest;001_NEW
002;002_teeeeeest;002_NEW
003;003_teeeeeest;003_NEW
```

### Description des colonnes

| Colonne              | Rôle                                                      |
| -------------------- | --------------------------------------------------------- |
| `PREFIX`             | Identifiant du dossier (utilisé en mode 2)                |
| `ACTUAL FOLDER NAME` | Nom exact actuel du dossier (utilisé en mode 1)           |
| `NEW FOLDER NAME`    | Nom cible du dossier (toujours utilisé pour le renommage) |

Les 2 modes utilisent la colonne `NEW FOLDER NAME` pour le renommage.
Il n'est pas necessaire de remplir les deux premières colonnes pour chaque ligne, selon le mode choisi.

Ne completer que la colonne correspondant au mode choisi :

- Mode 1 : remplir `ACTUAL FOLDER NAME` et `NEW FOLDER NAME`
- Mode 2 : remplir `PREFIX` et `NEW FOLDER NAME`

---

## ▶️ Utilisation

### Installation

Aucune dépendance externe requise (Node.js ≥ 18 recommandé).

### Lancer le script

```bash
npm start
```

Ou directement :

```bash
node scripts/renameFolders.js
```

---

## 🧭 Choix du mode

Au lancement, un menu s’affiche :

```
📂 Renommage de dossiers
1 → Détection par ACTUAL FOLDER NAME
2 → Détection par PREFIX
```

### Mode 1 — Détection par nom

- Le script cherche un dossier dont le nom est **strictement égal** à `ACTUAL FOLDER NAME`
- Il le renomme en `NEW FOLDER NAME`

### Mode 2 — Détection par préfixe

- Le script cherche un dossier commençant par :
  ```
  PREFIX_
  ```
  (ex: `001_quelque_chose`)
- Il le renomme en `NEW FOLDER NAME`

---

## ✅ Comportements de sécurité

- Aucun renommage si le dossier est déjà correctement nommé
- Aucun écrasement de dossier existant
- Refus automatique si plusieurs dossiers correspondent
- Logs clairs : succès, ignoré, conflit, non trouvé

---

## ⚠️ Encodage CSV (important)

Le fichier `folders.csv` **doit être encodé en UTF-8**.

Si tu vois des caractères `�` :

- Ré-enregistre le fichier en UTF-8 (VS Code ou Excel → CSV UTF-8)
- Sinon les dossiers seront renommés avec des caractères corrompus

---

## 🧪 Exemple

Avant :

```
001_teeeeeest
```

CSV :

```
001;001_teeeeeest;001_NEW
```

Après :

```
001_NEW
```

---

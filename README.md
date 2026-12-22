# დადასტურება ბანკი — Banking System Project (Scenario 1)

A complete **Console-based Dashboard** assignment solution for **Scenario 1 — Banking System**, built with **vanilla TypeScript, Vite, HTML and CSS only**. No React, no UI framework, no state library.

The repository root contains **only** the three student project folders plus Markdown documentation and `.gitignore`:

```text
dadastureba_ts/
├─ student1_project/
│  ├─ 01_individual_work/      ← independent loan calculator app (own package)
│  ├─ 02_integrated_project/   ← integrated dashboard (own package)
│  └─ info.md
├─ student2_project/
│  ├─ 01_individual_work/      ← independent currency converter app (own package)
│  ├─ 02_integrated_project/   ← integrated dashboard (own package)
│  └─ info.md
├─ student3_project/
│  ├─ 01_individual_work/      ← independent deposit calculator app (own package)
│  ├─ 02_integrated_project/   ← integrated dashboard (own package)
│  └─ info.md
├─ .gitignore
├─ README.md
└─ GIT_INSTRUCTIONS.md
```

There is **no root `package.json`, no root `node_modules`, and no root scripts**. Every one of the six apps is a separate npm package with its own `package.json`, `package-lock.json`, scripts and dependencies. `node_modules/` folders are **not stored** in the project — run `npm install` inside an app folder before running or rebuilding that app.

- Each `01_individual_work/` is a **separate, independent application**: its own HTML, inline CSS, TypeScript module, DOM wiring, npm package and bundled `dist/`. It does not import code or packages from another app.
- Each `02_integrated_project/` is a **complete, self-contained integrated dashboard** that combines all three modules (loan + currency + deposit), has its own npm package and bundled `dist/`. Hash views: `#/overview`, `#/loan`, `#/currency`, `#/deposit`.
- `info.md` is the Georgian evidence card for that student.
- The entire user interface is in **Georgian** (`<html lang="ka">`), including validation errors, result labels and Georgian number formatting (`1 234,56 ₾`, `$92,00`, `€92,00`).

---

## 1. Students, modules and branches

| Student folder | Role | Independent app | Own module file | Git branch |
| --- | --- | --- | --- | --- |
| `student1_project` | Student 1 | Loan Calculator | `loanCalculator.ts` | `feature/loan-calculator` |
| `student2_project` | Student 2 | Currency Converter (`switch-case`) | `currencyConverter.ts` | `feature/currency-converter` |
| `student3_project` | Student 3 | Deposit Calculator (`if-else`) | `depositCalculator.ts` | `feature/deposit-calculator` |

---

## 2. Project structure

```text
student1_project/
├─ 01_individual_work/                 # independent loan calculator (own package)
│  ├─ package.json                     # student1-loan-calculator — own scripts + devDependencies
│  ├─ package-lock.json
│  ├─ tsconfig.json
│  ├─ index.html                       # Georgian markup + inline CSS
│  ├─ src/
│  │  ├─ loanCalculator.ts             # own module logic
│  │  └─ main.ts                        # DOM wiring for the standalone app
│  └─ dist/                            # bundled standalone app (base: './')
├─ 02_integrated_project/              # combined dashboard (own package)
│  ├─ package.json                     # student1-banking-dashboard — own scripts + devDependencies
│  ├─ package-lock.json
│  ├─ index.html
│  ├─ tsconfig.json
│  ├─ vite.config.ts
│  ├─ src/
│  │  ├─ main.ts
│  │  ├─ style.css
│  │  ├─ modules/
│  │  │  ├─ loanCalculator.ts
│  │  │  ├─ currencyConverter.ts
│  │  │  └─ depositCalculator.ts
│  │  └─ utils/format.ts
│  └─ dist/                            # bundled integrated dashboard (base: './')
└─ info.md

student2_project/
├─ 01_individual_work/                 # independent currency converter (own package)
│  ├─ package.json                     # student2-currency-converter
│  ├─ package-lock.json
│  ├─ tsconfig.json
│  ├─ index.html
│  ├─ src/
│  │  ├─ currencyConverter.ts
│  │  └─ main.ts
│  └─ dist/                            # bundled standalone app
├─ 02_integrated_project/              # combined dashboard (own package)
│  ├─ package.json                     # student2-banking-dashboard
│  ├─ package-lock.json
│  ├─ dist/                            # bundled integrated dashboard
│  └─ … (same integrated source files as above)
└─ info.md

student3_project/
├─ 01_individual_work/                 # independent deposit calculator (own package)
│  ├─ package.json                     # student3-deposit-calculator
│  ├─ package-lock.json
│  ├─ tsconfig.json
│  ├─ index.html
│  ├─ src/
│  │  ├─ depositCalculator.ts
│  │  └─ main.ts
│  └─ dist/                            # bundled standalone app
├─ 02_integrated_project/              # combined dashboard (own package)
│  ├─ package.json                     # student3-banking-dashboard
│  ├─ package-lock.json
│  ├─ dist/                            # bundled integrated dashboard
│  └─ … (same integrated source files as above)
└─ info.md
```

Each `studentN_project/` folder contains **only** the three required entries: `01_individual_work/`, `02_integrated_project/` and `info.md`. `node_modules/` is not stored in any app; install an app's own packages with `npm install` inside that app folder only when you need to run or rebuild it.

> Before zipping for submission, copy/rename `studentN_project` to `სახელი_გვარი_პროექტი` and fill in `info.md`. If you ran `npm install` locally, delete `node_modules/` from the copy (keep `package.json`, `package-lock.json` and both `dist/` folders).

---

## 3. Running an app (own packages per app)

Requirements: **Node.js 22+** and npm (tested with Node v22.14.0, npm 10.9.2, git 2.54.0).

Each app is installed and run independently from its own folder. Do **not** run `npm install` at the repository root — there is no root package and no `node_modules/` folders are stored. Before working on or rebuilding an app, run `npm install` inside that app's folder; it installs that app's own packages locally. Both the independent apps and the integrated dashboards already contain prebuilt `dist/` bundles that can be served from any static server.

| App | Folder | Package name | Start dev server |
| --- | --- | --- | --- |
| Student 1 independent | `student1_project/01_individual_work` | `student1-loan-calculator` | `npm run dev` |
| Student 2 independent | `student2_project/01_individual_work` | `student2-currency-converter` | `npm run dev` |
| Student 3 independent | `student3_project/01_individual_work` | `student3-deposit-calculator` | `npm run dev` |
| Student 1 integrated | `student1_project/02_integrated_project` | `student1-banking-dashboard` | `npm run dev` |
| Student 2 integrated | `student2_project/02_integrated_project` | `student2-banking-dashboard` | `npm run dev` |
| Student 3 integrated | `student3_project/02_integrated_project` | `student3-banking-dashboard` | `npm run dev` |

Example — Student 2's independent app:

```bash
cd student2_project/01_individual_work
npm install          # installs this app's own packages into its local node_modules/
npm run dev          # → http://localhost:5173
npm run typecheck
npm run build        # tsc --noEmit && vite build --base=./ → dist/
npm run preview      # serves the bundled standalone app from dist/
```

Example — Student 1's integrated dashboard:

```bash
cd student1_project/02_integrated_project
npm install          # installs this app's own packages into its local node_modules/
npm run dev          # → http://localhost:5173
npm run typecheck
npm run build        # tsc --noEmit && vite build → dist/
npm run preview      # serves the bundled Georgian dashboard from dist/
```

Every app in the table has the same four scripts: `dev`, `build`, `preview`, `typecheck`. Vite dev servers default to port `5173`; run one dev server at a time (stop the previous one before starting another app).

### How the independent apps and integrated dashboards stay consistent

There is no root sync script. The files are already kept in sync, and future changes follow this manual rule:

- **Module logic** (`loanCalculator.ts`, `currencyConverter.ts`, `depositCalculator.ts`):
  - The student's own `studentN_project/01_individual_work/src/<module>.ts` is the primary copy for their independent app. Run `npm run build` in that independent app (after `npm install` if needed) to refresh its bundled `dist/`.
  - The same module must also exist in every integrated dashboard at `studentK_project/02_integrated_project/src/modules/<module>.ts` (K = 1, 2, 3). When a module changes, copy it into all three integrated projects and run `npm run build` inside each one so all three integrated `dist/` folders are refreshed.
- **Integrated dashboard shell** (`index.html`, `src/main.ts`, `src/style.css`, `src/utils/format.ts`, configs):
  - Apply changes to all three integrated projects and run `npm run build` in each.
- **Package files** (`package.json`, `package-lock.json`) belong to each app individually. The integrated projects are identical in source and build; their package names differ per student (`student1-banking-dashboard`, `student2-banking-dashboard`, `student3-banking-dashboard`).

After rebuilding an integrated project, `dist/index.html` and `dist/assets/*` are refreshed by Vite (`base: './'`, so the built dashboard works from any sub-folder).

---

## 4. Module rules and examples

All money values are rounded to 2 decimals (`Math.round((value + Number.EPSILON) * 100) / 100`).

### Module 01 — Loan Calculator (Student 1)

Standard annuity formula in `student1_project/01_individual_work/src/loanCalculator.ts`:

```text
monthlyRate = annualRate / 100 / 12
M = P · r · (1 + r)ⁿ / ((1 + r)ⁿ − 1)
```

- `P` = principal, `r` = monthly rate, `n` = term in whole months.
- **0% rate:** `M = P / n` (no division by zero).
- Also returns total payment (`M · n`) and total interest (`total − principal`).
- Validation: principal > 0, rate ≥ 0, months a whole number ≥ 1.

**Example:** 10 000 ₾, 12% annual, 24 months → **470,73 ₾ / month**, total **11 297,63 ₾**, interest **1 297,63 ₾**.

### Module 02 — Currency Converter (Student 2)

Conversion uses a `switch` statement (`usdValueOfOneUnit`) as required, in `student2_project/01_individual_work/src/currencyConverter.ts`:

| Currency | Value of 1 unit in USD | Given fixed rate |
| --- | --- | --- |
| USD | `1` | base |
| GEL | `0.37` | `1 GEL = 0.37 USD` |
| EUR | `1 / 0.92` | `1 USD = 0.92 EUR` |
| GBP | `1 / 0.79` | `1 USD = 0.79 GBP` |

`rate(from → to) = usdValue(from) / usdValue(to)`, `converted = round(amount · rate)`.

**Examples:** 100 USD → 92,00 EUR · 100 GEL → 37,00 USD · 100 USD → 270,27 GEL · 100 EUR → 85,87 GBP.

The UI supports swapping the pair, live recalculation, Reset, and a rates table vs USD.

### Module 03 — Deposit Calculator (Student 3)

Business rule implemented with `if / else` in `student3_project/01_individual_work/src/depositCalculator.ts`:

```ts
if (years > 5) {
  finalAmount = amount * Math.pow(1 + rate, years); // annual compound interest
} else {
  finalAmount = amount * (1 + rate * years);         // simple interest
}
```

where `rate = annualRate / 100`.

- **5 years or less** → simple interest: `A = P · (1 + r · t)`
- **More than 5 years** → annual compound interest: `A = P · (1 + r)ᵗ`
- Validation: amount > 0, rate ≥ 0, years > 0 (decimals allowed).

**Examples:** 1 000 ₾, 10% annual, 5 years → **1 500,00 ₾** (simple) · 6 years → **1 771,56 ₾** (compound).

> **Note on the deposit rule:** the assignment text (`years > 5`) was taken from the task photos. If your teacher's exact wording is `years >= 5` (or different), change `if (years > 5)` in `student3_project/01_individual_work/src/depositCalculator.ts`, update the rule text in that app's `index.html` if needed, copy the module into all three integrated `src/modules/depositCalculator.ts` files, and run `npm run build` in each integrated app.

---

## 5. Georgian localisation details

- All `index.html` files use `lang="ka"`, Georgian meta descriptions, titles, labels, buttons, notes and examples.
- All validation error messages and rule explanations are in Georgian.
- **Number format** is deterministic and does not depend on browser ICU data: thousands separator is a non-breaking space (`\u00A0`), decimal separator is a comma. It is built from `Intl.NumberFormat('en-US').formatToParts()` in the integrated `src/utils/format.ts` and inlined in each independent app's `src/main.ts`. Output looks like `11 297,63 ₾`, `$92,00`, `€92,00`, `10,0%`.
- GEL is shown with a suffix (`1 000,00 ₾`); USD/EUR/GBP with a prefix (`$100,00`, `€92,00`, `£79,00`).
- Fonts: `'Segoe UI Variable Text', 'Segoe UI', 'Sylfaen', ...` and `'Sylfaen', 'Noto Serif Georgian', Georgia, ...` for display headings.
- The integrated dashboard is hash-routed (`#/overview`, `#/loan`, `#/currency`, `#/deposit`) and shows a live snapshot of the latest result from all three modules on the overview page.

---

## 6. Submission checklist

For each student, use that student's project folder:

1. Fill in `studentN_project/info.md` (Georgian fields):
   - `სტუდენტი`, `გუნდის ნომერი`, `გუნდის თემატიკა`, `ჩემი როლი გუნდში`
   - `GitHub რეპოზიტორიის ლინკი`
   - `ჩემი ინდივიდუალური Branch` (pre-filled: `feature/loan-calculator`, `feature/currency-converter`, `feature/deposit-calculator`)
   - `ჩემი ბოლო Commit-ის ჰეში`
2. Copy `studentN_project` and rename the copy to `სახელი_გვარი_პროექტი` (keep the working folders untouched).
3. If you ran `npm install` while testing, delete `node_modules/` from **both** apps in the copied folder (keep `package.json`, `package-lock.json` and both `dist/` folders).
4. Verify the copy contains **exactly** these three entries at its top level:

   ```text
   სახელი_გვარი_პროექტი/
   ├─ 01_individual_work/
   │  ├─ package.json
   │  ├─ package-lock.json
   │  ├─ tsconfig.json
   │  ├─ index.html
   │  ├─ src/                     ← only the student's own .ts files (module + main.ts)
   │  └─ dist/                    ← bundled independent app (index.html + assets/)
   ├─ 02_integrated_project/
   │  ├─ package.json
   │  ├─ package-lock.json
   │  ├─ index.html
   │  ├─ tsconfig.json
   │  ├─ vite.config.ts
   │  ├─ src/                     ← all three modules + dashboard shell
   │  └─ dist/                    ← bundled integrated dashboard (index.html + assets/)
   └─ info.md
   ```

5. Make sure there is **no `node_modules/`** inside the archive copy, and `info.md` has no `[...]` placeholders.
6. Zip the `სახელი_გვარი_პროექტი` folder so that the zip has that folder at its root, and name it:

   ```text
   ჯგუფი_[ნომერი]_[სახელი_გვარი]_შეფასება_[1_ან_2].zip
   ```

   Example PowerShell commands (for Student 1):

   ```powershell
   Copy-Item "student1_project" "$env:USERPROFILE\Desktop\სახელი_გვარი_პროექტი" -Recurse
   Remove-Item "$env:USERPROFILE\Desktop\სახელი_გვარი_პროექტი\01_individual_work\node_modules" -Recurse -Force -ErrorAction SilentlyContinue
   Remove-Item "$env:USERPROFILE\Desktop\სახელი_გვარი_პროექტი\02_integrated_project\node_modules" -Recurse -Force -ErrorAction SilentlyContinue
   Compress-Archive -Path "$env:USERPROFILE\Desktop\სახელი_გვარი_პროექტი" `
     -DestinationPath "$env:USERPROFILE\Desktop\ჯგუფი_12_სახელი_გვარი_შეფასება_1.zip"
   ```

7. Optional verification after extracting the zip:

   ```powershell
   cd "$env:USERPROFILE\Desktop\სახელი_გვარი_პროექტი\01_individual_work"
   npm install
   npm run typecheck
   npm run dev

   cd "..\02_integrated_project"
   npm install
   npm run build
   npm run preview
   ```

   The Georgian independent app and combined dashboard should work with the example values above.

For the GitHub branch → PR → review → merge workflow, branch protection, and post-merge `git pull` + build rules, see **[GIT_INSTRUCTIONS.md](GIT_INSTRUCTIONS.md)**.

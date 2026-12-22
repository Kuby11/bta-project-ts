# Git / GitHub Workflow — Banking System Team Project

This guide covers the Git task for the **Banking System (Scenario 1)** assignment: one shared GitHub repository, three student project folders, one branch per student, Pull Requests with team review, protected `main`, post-merge `git pull` + build, `info.md` evidence, and the final ZIP archive.

Repository layout:

```text
student1_project/   01_individual_work/   02_integrated_project/   info.md
student2_project/   01_individual_work/   02_integrated_project/   info.md
student3_project/   01_individual_work/   02_integrated_project/   info.md
.gitignore   README.md   GIT_INSTRUCTIONS.md
```

- There is **no root `package.json`, no root `node_modules`, and no root scripts**.
- Each of the six apps has its **own `package.json` and `package-lock.json`**. Run `npm install` / `npm run ...` from inside the app folder, never from the repository root.
- `node_modules/` is ignored by `.gitignore` and is **not stored in the project**; run `npm install` inside an app folder only when you need to run or rebuild it.
- `package.json`, `package-lock.json` and the prebuilt `dist/` bundles of **both** the independent apps and the integrated dashboards are tracked.

Project folders and branch names:

| Student | Folder | Own module | Branch |
| --- | --- | --- | --- |
| Student 1 | `student1_project/` | Loan Calculator — `loanCalculator.ts` | `feature/loan-calculator` |
| Student 2 | `student2_project/` | Currency Converter — `currencyConverter.ts` | `feature/currency-converter` |
| Student 3 | `student3_project/` | Deposit Calculator — `depositCalculator.ts` | `feature/deposit-calculator` |

Each student folder contains exactly: `01_individual_work/` (independent app with its own package), `02_integrated_project/` (complete combined dashboard with its own package) and `info.md`.

Rules from the assignment:

- **Never push directly to `main`.**
- Every student works only on their own `feature/...` branch.
- Changes reach `main` only through a **Pull Request + review + merge**.
- After every merge, every team member runs `git pull origin main` and builds `02_integrated_project` in each student folder.

> The project folder is not a Git repository yet. The team leader performs Step 1 once. Everyone needs Git, Node.js 22+ and a GitHub account.

---

## Step 0 — One-time Git setup (each student)

```bash
git --version
git config --global user.name "სახელი გვარი"
git config --global user.email "your-github-email@example.com"
git config --global init.defaultBranch main
```

Use the email connected to your GitHub account so commits are linked to your profile.

--

## Step 1 — Team leader: create the repository and protect `main`

Do this once, before the others start.

### 1.1 Create an empty repository on GitHub

1. GitHub → **+** → **New repository**.
2. Name: e.g. `banking-system` (or `dadastureba-banking`).
3. Visibility: public or private as your teacher requires.
4. **Do NOT** add a README, `.gitignore` or license — this project already has them. An empty repo avoids unrelated-history problems.
5. Create repository.

### 1.2 Initialize the local project and push the initial commit

From the project folder (`C:\Users\BTA\Documents\dadastureba_ts`):

```bash
git init -b main
git status
git add .
git commit -m "chore: initial banking system project structure"
git remote add origin https://github.com/<owner>/<repo>.git
git push -u origin main
```

Before committing, check with `git status` that:

- only `student1_project/`, `student2_project/`, `student3_project/`, `.gitignore`, `README.md` and `GIT_INSTRUCTIONS.md` are at the root;
- `node_modules/` folders are **not** staged (`.gitignore` excludes every `node_modules/`);
- every app's `package.json`, `package-lock.json` and the six `dist/` bundles (three independent apps + three integrated dashboards) **are** tracked.

After this initial push, `main` is protected. The leader must not push directly to `main` anymore either.

### 1.3 Invite the other two students

GitHub repo → **Settings** → **Collaborators** (or **Collaborators and teams**) → **Add people** → add both GitHub usernames → each teammate accepts the invitation (email or GitHub notifications). They need **Write** access to push branches to the same repository.

### 1.4 Protect `main`

Repo → **Settings** → **Branches** → **Add branch protection rule** (or **Add classic branch protection rule**) → branch name pattern: `main`:

- ✅ Require a pull request before merging
- ✅ Require approvals — `1` or `2` (with 3 members, at least 1 approval is mandatory; ideally both teammates review)
- ✅ Dismiss stale pull request approvals when new commits are pushed (recommended)
- ✅ Require conversation resolution before merging
- ✅ Do not allow bypassing the above settings (if available)
- ❌ Allow force pushes / Allow deletions

If your GitHub plan does not offer branch protection for this repository, the team rule still applies: **only merge through Pull Requests; never `git push origin main`**.

---

## Step 2 — Every student: clone, install own packages, create your branch

Each student clones the repository (only once):

```bash
git clone https://github.com/<owner>/<repo>.git
cd <repo>
git switch main
git pull origin main
```

There is no root install, and the repository does not contain `node_modules/` folders. Install packages inside each app folder when you need to run or rebuild it (each app has its own `package.json` / `package-lock.json`):

```bash
# Student 1 example — install own independent app + integrated dashboards you will build/test
cd student1_project/01_individual_work
npm install
cd ../../student1_project/02_integrated_project
npm install
```

> Each app downloads its own packages into its own `node_modules/` folder. `node_modules/` is never committed. The prebuilt `dist/` bundles already exist and can be served without installing anything.

Now create the branch with **your** name from the table above:

```bash
# Student 1
git switch -c feature/loan-calculator

# Student 2
git switch -c feature/currency-converter

# Student 3
git switch -c feature/deposit-calculator

git branch --show-current   # should print your feature/... branch
```

> If the leader works in the already-initialized local folder, they simply run `git switch -c feature/loan-calculator` there (their `node_modules/` are already installed locally).

Branch naming matters — `info.md` must reference the branch you actually pushed.

---

## Step 3 — Make your changes and commit

### 3.1 What each student owns

| Student | Edit these files | Also update (integration) |
| --- | --- | --- |
| Student 1 | `student1_project/01_individual_work/**` (loan app + its package files), `student1_project/info.md` | Copy `loanCalculator.ts` into all three integrated `src/modules/`; rebuild all three integrated dashboards |
| Student 2 | `student2_project/01_individual_work/**` (currency app + its package files), `student2_project/info.md` | Copy `currencyConverter.ts` into all three integrated `src/modules/`; rebuild all three integrated dashboards |
| Student 3 | `student3_project/01_individual_work/**` (deposit app + its package files), `student3_project/info.md` | Copy `depositCalculator.ts` into all three integrated `src/modules/`; rebuild all three integrated dashboards |

How the files relate:

- `studentN_project/01_individual_work/` is the student's **own independent app**: own HTML, inline CSS, TypeScript module, DOM wiring, `package.json` and bundled `dist/`.
- `studentK_project/02_integrated_project/` (K = 1, 2, 3) are three complete copies of the **combined dashboard** (loan + currency + deposit), each with its own `package.json` and bundled `dist/`.
- The module files `src/modules/loanCalculator.ts`, `currencyConverter.ts`, `depositCalculator.ts` inside each integrated dashboard must match the corresponding module in `studentN_project/01_individual_work/src/`.
- There is no root sync script: when you change your module, run `npm run build` in your own independent app to refresh its `dist/`, copy the module into **all three** integrated projects, and run `npm run build` inside **each** of them so every integrated `dist/` is refreshed.
- If your change affects the **integrated dashboard UI** (`index.html`, `src/main.ts`, `src/style.css`, `src/utils/format.ts` in `02_integrated_project/`), apply the same change to all three integrated copies and rebuild all three. Mention this in the PR so the team reviews it.
- Do not edit another student's `01_individual_work/` or `info.md`. All three integrated copies are shared integration points and may be updated as described above.
- If you add or change a dependency, run `npm install` in that app only and commit its updated `package.json` + `package-lock.json`. Do not commit `node_modules/`.
- Each student should make at least one meaningful commit for their module — e.g. refine validation/messages, improve a UI note or example, fix an edge case, add a small feature. Every commit must compile.

### 3.2 Edit → check → sync module → build → stage → commit

Example for **Student 2** (adjust paths for loan/deposit):

```bash
# 1. Test and bundle your independent app using its own packages
cd student2_project/01_individual_work
npm install                 # only if node_modules/ is missing (fresh clone)
npm run typecheck
npm run dev                 # check in browser, e.g. 100 USD → 92,00 EUR
npm run build               # refreshes 01_individual_work/dist/
cd ../..

# 2. Copy your module into all three integrated dashboards
cp student2_project/01_individual_work/src/currencyConverter.ts student1_project/02_integrated_project/src/modules/currencyConverter.ts
cp student2_project/01_individual_work/src/currencyConverter.ts student2_project/02_integrated_project/src/modules/currencyConverter.ts
cp student2_project/01_individual_work/src/currencyConverter.ts student3_project/02_integrated_project/src/modules/currencyConverter.ts

# 3. Build each integrated dashboard with its own packages
(cd student1_project/02_integrated_project && npm run build)
(cd student2_project/02_integrated_project && npm run build)
(cd student3_project/02_integrated_project && npm run build)

# 4. Check the combined dashboard
(cd student1_project/02_integrated_project && npm run preview)

# 5. Review changes and stage your work
git status
git diff
git add student2_project/01_individual_work student2_project/info.md
git add student1_project/02_integrated_project/src/modules/currencyConverter.ts student1_project/02_integrated_project/dist
git add student2_project/02_integrated_project student3_project/02_integrated_project
# (or `git add -A` after reviewing `git status`; node_modules/ is ignored)
git commit -m "feat(currency): refine validation messages and examples"
git status
```

For **Student 1**, the independent app and the first integrated project live in the same folder name:

```bash
cd student1_project/01_individual_work && npm run typecheck && npm run dev   # test the loan app
cd ../..
# copy loanCalculator.ts into all three integrated src/modules/, then build each integrated project as above
```

Suggested commit message prefixes:

- `feat(loan): ...`, `feat(currency): ...`, `feat(deposit): ...` — module changes
- `fix(...)`: bug fixes
- `docs(info): ...` — `info.md` updates
- `chore(build): ...` — final rebuild/sync commit

Push your branch:

```bash
git push -u origin feature/currency-converter   # your own branch name
```

After the first push, `git push` is enough on later commits.

If `main` moved since you created your branch, refresh your branch **before** opening/updating the PR:

```bash
git fetch origin
git rebase origin/main
# if there are conflicts: fix files, git add <files>, git rebase --continue
git push --force-with-lease origin feature/currency-converter
```

Only rebase/force-push **your own feature branch**, never `main`. If a conflict is inside generated `dist/` files, take either side to finish the rebase, then rerun `npm run build` inside each affected `02_integrated_project` and stage the regenerated result before continuing.

---

## Step 4 — Open a Pull Request (PR)

On GitHub, after pushing your branch:

1. Repo → **Pull requests** → **New pull request** (or use the “Compare & pull request” banner).
2. **base:** `main` ← **compare:** `feature/currency-converter` (your branch). Check that it says “Able to merge”.
3. Title: e.g. `feat(currency): refine currency converter validation and examples`.
4. Description — use this template:

   ```markdown
   ## რა შეიცვალა
   - ...

   ## როგორ შევამოწმოთ
   - [ ] `cd student2_project/01_individual_work && npm run typecheck && npm run dev`
   - [ ] დამოუკიდებელი აპი: 100 USD → 92,00 EUR
   - [ ] `student1_project/02_integrated_project` → `npm run build && npm run preview`
   - [ ] `student2_project/02_integrated_project` → `npm run build`
   - [ ] `student3_project/02_integrated_project` → `npm run build`

   ## დამატებით
   Closes #<issue> (if you created an issue)
   ```

5. **Reviewers:** request both teammates (at least one approval is required; both reviews are strong evidence of teamwork).
6. **Create pull request**.
7. **Do not merge your own PR** without a teammate's approval.

---

## Step 5 — Review and merge (team)

### Reviewer (both teammates)

1. Open the PR → **Files changed** tab.
2. Check the code, the UI description, that the three integrated copies still match each other (module files + `dist/`), and that no `node_modules/`, secrets or unrelated files were added.
3. Hover a line → **+** to leave a comment if needed.
4. Click **Review changes** → write a short review → choose:
   - **Approve** — changes are ready; or
   - **Request changes** — the author must fix something.
5. **Submit review**.

### Author

- If changes are requested: fix locally on your branch, copy the module into all three integrated projects, run `npm run build` in each, `git add`, `git commit`, `git push`. The PR updates automatically.
- Reply to comments and click **Resolve conversation** after each fix.
- Re-request review if required.

### Merge (team leader or an approved teammate)

1. Wait until **at least one approval** is green and all conversations are resolved.
2. Click **Merge pull request**. Recommended strategy: **Create a merge commit** — preserves each student's commits so the commit hashes written in `info.md` remain easy to find.
3. **Do not delete the branch yet** (or keep a note of the branch name and commit hash) — the teacher may want to inspect `feature/...` branches. You can delete branches after grades are published.
4. Tell the team the merge is done.

Repeat Steps 3–5 for Student 1, Student 2 and Student 3 (and any follow-up PRs).

---

## Step 6 — After every merge: update `main` and build

Every team member, after **every** merged PR:

```bash
git switch main
git pull origin main

# Install/refresh each app's own packages if package files changed, then build each integrated dashboard
(cd student1_project/02_integrated_project && npm install && npm run build)
(cd student2_project/02_integrated_project && npm install && npm run build)
(cd student3_project/02_integrated_project && npm install && npm run build)

# Check the combined Georgian dashboard
(cd student1_project/02_integrated_project && npm run preview)
```

The assignment rule requires building `02_integrated_project` after each merge — because every student has a complete integrated copy with its own packages, build all three as shown above.

For independent apps whose package files changed, run `npm install` inside that app folder (it will be listed in the PR). If `git status` shows generated changes in integrated `dist/` files after building on `main`, **do not commit or push them directly to `main`** (it is protected). Report it to the team; the final build PR (Step 7) will bring all generated files up to date.

---

## Step 7 — Final integration build PR (once all three modules are merged)

After the three module PRs are merged, one student (usually the leader) creates the final rebuild branch so every integrated copy and every `dist/` matches the final source:

```bash
git switch main
git pull origin main
git switch -c chore/final-build

# Type-check each independent app with its own local packages
(cd student1_project/01_individual_work && npm install && npm run typecheck)
(cd student2_project/01_individual_work && npm install && npm run typecheck)
(cd student3_project/01_individual_work && npm run typecheck)

# Ensure the integrated modules match the independent apps, then build each integrated app
# Example check: the three module files should have no differences against their source apps
diff student1_project/01_individual_work/src/loanCalculator.ts student1_project/02_integrated_project/src/modules/loanCalculator.ts
diff student2_project/01_individual_work/src/currencyConverter.ts student1_project/02_integrated_project/src/modules/currencyConverter.ts
diff student3_project/01_individual_work/src/depositCalculator.ts student1_project/02_integrated_project/src/modules/depositCalculator.ts

(cd student1_project/02_integrated_project && npm install && npm run build)
(cd student2_project/02_integrated_project && npm install && npm run build)
(cd student3_project/02_integrated_project && npm install && npm run build)

git status
git add -A
git commit -m "chore(build): rebuild integrated dashboards and sync all student projects"
git push -u origin chore/final-build
```

Open a PR `chore/final-build` → `main`, review it as before, merge it, and **everyone** runs:

```bash
git switch main
git pull origin main
(cd student1_project/02_integrated_project && npm install && npm run build)
(cd student2_project/02_integrated_project && npm install && npm run build)
(cd student3_project/02_integrated_project && npm install && npm run build)
git status
```

Now all three `02_integrated_project/` copies contain the final Georgian combined dashboard and matching `dist/`, and the working tree should be clean.

---

## Step 8 — Fill in `info.md` with final evidence

Each student edits only their own `studentN_project/info.md` (the file is Georgian). It must contain:

- `სტუდენტი` — your first and last name
- `გუნდის ნომერი` — your group number
- `გუნდის თემატიკა` — `სცენარი 1 — საბანკო სისტემა (Banking System)`
- `ჩემი როლი გუნდში` — pre-filled, e.g. `სტუდენტი 1 — სესხის კალკულატორი (loanCalculator.ts)`
- `GitHub რეპოზიტორიის ლინკი` — full repo URL, e.g. `https://github.com/<owner>/<repo>`
- `ჩემი ინდივიდუალური Branch` — pre-filled, must match what you pushed (`feature/loan-calculator` / `feature/currency-converter` / `feature/deposit-calculator`)
- `ჩემი ბოლო Commit-ის ჰეში` — hash of your latest module commit

Get your commit hash (while your branch still exists):

```bash
git switch feature/loan-calculator        # your branch
git log -1 --format=%H                     # or: git log --oneline -5
```

or without switching branches:

```bash
git log --all --author="სახელი გვარი" --oneline -5
git log -1 --format=%H feature/loan-calculator
```

> Hash tip: if you later make a separate commit that only edits `info.md`, the hash you wrote becomes the "previous" commit. That is fine — the hash must point to a real commit of your work that exists on GitHub (ideally the commit containing your module changes). Verify it with `git show <hash>` or GitHub → **Commits**. Do not invent a hash.

Replace all remaining `[...]` placeholders. If you commit the `info.md` update, do it in a small PR (e.g. `docs(info): fill student 1 evidence card`) and merge as before; or update it locally in the copy you submit, as long as the submitted `info.md` is complete. Build commands never overwrite `info.md`.

---

## Step 9 — Create the submission archive (ZIP)

The archive must contain exactly the required hierarchy. Do this **per student** from their project folder (`student1_project`, `student2_project` or `student3_project`):

```text
[სახელი_გვარი]_პროექტი/
├─ 01_individual_work/
│  ├─ package.json
│  ├─ package-lock.json
│  ├─ tsconfig.json
│  ├─ index.html
│  ├─ src/                     ← only own .ts files (module + main.ts)
│  └─ dist/                    ← bundled independent app (index.html + assets/)
├─ 02_integrated_project/
│  ├─ package.json
│  ├─ package-lock.json
│  ├─ index.html
│  ├─ tsconfig.json
│  ├─ vite.config.ts
│  ├─ src/
│  └─ dist/
└─ info.md
```

The `[student]_project` folder must contain **only** these three entries: `01_individual_work/`, `02_integrated_project/`, `info.md`. Both apps keep their own `package.json` and `package-lock.json`, and **`node_modules/` is not included** in the archive (the project folders normally have no `node_modules/` anyway).

### 9.1 Copy, rename and remove `node_modules`

```powershell
# Example for Student 1 (replace სახელი_გვარი and group number)
Copy-Item "student1_project" "$env:USERPROFILE\Desktop\სახელი_გვარი_პროექტი" -Recurse
Remove-Item "$env:USERPROFILE\Desktop\სახელი_გვარი_პროექტი\01_individual_work\node_modules" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item "$env:USERPROFILE\Desktop\სახელი_გვარი_პროექტი\02_integrated_project\node_modules" -Recurse -Force -ErrorAction SilentlyContinue
```

The `Remove-Item` lines only matter if you ran `npm install` locally while testing. Make sure the copy contains no `node_modules`, no `.vite`, no temporary files and no extra files at the top level.

### 9.2 Check before zipping

- `01_individual_work/` contains `package.json`, `package-lock.json`, `tsconfig.json`, `index.html`, `src/` with **only** `.ts` files, and a bundled `dist/` (with `index.html` and `assets/`):
  - Student 1: `loanCalculator.ts`, `main.ts`
  - Student 2: `currencyConverter.ts`, `main.ts`
  - Student 3: `depositCalculator.ts`, `main.ts`
- `02_integrated_project/` contains `package.json`, `package-lock.json`, `index.html`, `tsconfig.json`, `vite.config.ts`, `src/` (with `modules/` for loan, currency and deposit) and `dist/` (with `index.html` and `assets/`).
- Each `dist/index.html` references its own local `./assets/...` files (no external URLs), so each bundled app can be opened from any static server or directly opened in a browser.
- `info.md` has no `[...]` placeholders and its branch/commit hash are real.
- Optional smoke test from the extracted archive copy (each app uses its own packages):

  ```powershell
  cd "$env:USERPROFILE\Desktop\სახელი_გვარი_პროექტი\01_individual_work"
  npm install
  npm run typecheck

  cd "..\02_integrated_project"
  npm install
  npm run build
  npm run preview
  ```

### 9.3 Zip with the required file name

Archive name pattern:

```text
ჯგუფი_[ნომერი]_[სახელი_გვარი]_შეფასება_[1_ან_2].zip
```

Example:

```powershell
Compress-Archive -Path "$env:USERPROFILE\Desktop\სახელი_გვარი_პროექტი" `
  -DestinationPath "$env:USERPROFILE\Desktop\ჯგუფი_12_სახელი_გვარი_შეფასება_1.zip"
```

Open the resulting zip once (or extract it to a temporary folder) and confirm that the **top-level folder inside** is `სახელი_გვარი_პროექტი/` containing `01_individual_work/`, `02_integrated_project/` and `info.md` directly — with no extra nested folder and no extra files at that level. Upload the `.zip` to the LMS/course page as required.

---

## Step 10 — Final verification commands

Run these before submitting (every member):

```bash
git status                          # should be clean: nothing to commit
git branch --show-current           # main after final pull
git branch -a                       # origin/main + feature branches exist
git remote -v                       # points to the team repo
git log --oneline --graph --decorate --all
git log --all --author="სახელი გვარი" --oneline
```

Checklist against the assignment:

- [ ] Repo root contains only `student1_project/`, `student2_project/`, `student3_project/`, Markdown files and `.gitignore`
- [ ] Repo has `main` + three `feature/...` branches, each created and pushed by the right student
- [ ] Each student has commits under their name (`git log --all --author=...`)
- [ ] Each feature branch was merged through a Pull Request with a teammate's review (visible in GitHub PR history)
- [ ] Nobody pushed commits directly to `main` after initial setup
- [ ] Each `studentN_project/` has exactly `01_individual_work/`, `02_integrated_project/` and `info.md`
- [ ] Every app has its own `package.json` / `package-lock.json`; `node_modules/` is ignored and not committed
- [ ] Each independent app builds/type-checks and runs from its own folder; each integrated dashboard builds from its own folder
- [ ] All three integrated copies combine all three modules and are built cleanly
- [ ] `info.md` in each student's folder is fully filled with real repo link, branch and commit hash
- [ ] ZIP hierarchy and naming follow `ჯგუფი_[ნომერი]_[სახელი_გვარი]_შეფასება_[1_ან_2].zip`

---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `npm install` fails at the repo root / `ENOENT package.json` | There is intentionally no root package. `cd` into the specific app folder (`studentN_project/01_individual_work` or `studentN_project/02_integrated_project`) and run `npm install` there. |
| `'vite' is not recognized` / `'tsc' is not recognized` | You are not inside the app folder or its local packages are missing. `cd` into the app and run `npm install`, then retry `npm run ...`. |
| `git push` rejected: `protected branch hook declined` / `GH006` | You are on `main`. Create a feature branch (`git switch -c feature/...`), push it and open a PR. Never bypass protection. |
| `Updates were rejected because the remote contains work that you do not have` | Someone pushed first. `git pull --rebase origin <your-branch>` (or `git pull origin main` before branching), resolve conflicts, push again. |
| Accidental commit on local `main` (not pushed) | `git switch -c feature/<your-module>` (moves the commit to a branch), then `git switch main && git reset --hard origin/main`. Only do this if you have no other uncommitted changes. |
| Merge conflict in a PR | On your feature branch: `git fetch origin && git merge origin/main` (or `git rebase origin/main`), open conflicted files, remove `<<<<<<<` / `=======` / `>>>>>>>` markers, keep the correct source code, `git add <files>`, finish merge/rebase (`git commit` or `git rebase --continue`), push. |
| Conflict in generated files (`dist/`) | Do not hand-merge generated files. Accept either side to finish the merge/rebase, run `npm run build` inside each affected `02_integrated_project`, check `git status`, stage the regenerated output, and commit/continue. |
| Individual app and integrated result disagree | Copy your updated module from `studentN_project/01_individual_work/src/<module>.ts` into all three `studentK_project/02_integrated_project/src/modules/<module>.ts` and run `npm run build` in each integrated app. |
| `refusing to merge unrelated histories` | The GitHub repo was created with a README/license. Easiest: recreate an empty repo (Step 1.1). Otherwise clone the GitHub repo and copy the project files into it. |
| `fatal: not a git repository` | Run commands from the repo root (where `.git` is), or clone the repo first. |
| Need to redo the archive after a fix | Re-run the builds via a `chore/...` PR, `git pull` in every clone, re-copy the student project folder, delete `node_modules/` from the copy, fill `info.md`, and re-zip. |

---

## Optional: local dry run (practice only)

If you want to rehearse the flow **locally** before using GitHub (or when working alone):

```bash
git init -b main
git add .
git commit -m "chore: initial banking system project structure"

git switch -c feature/loan-calculator
# edit files ...
(cd student1_project/02_integrated_project && npm run build)
git add -A
git commit -m "feat(loan): practice change"

git switch main
git merge --no-ff feature/loan-calculator
git log --oneline --graph --decorate --all
```

A local-only run does **not** replace the assignment evidence — the teacher needs real GitHub branches, Pull Requests, reviews and merges, so perform Steps 1–10 on GitHub for submission.

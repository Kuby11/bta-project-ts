# საბანკო სისტემა (Banking System) — გუნდური პროექტი

პროექტი დაყოფილია სამ ბრენჩად (თითოეული სტუდენტისთვის ცალკე ბრენჩი). `main` ბრენჩზე მოცემულია ბმულები თითოეულ ბრენჩზე.

## ბრენჩების სტრუქტურა

| სტუდენტი | მოდული | ბრენჩი |
| --- | --- | --- |
| საბა ქოჩქიანი | სესხის კალკულატორი (`loanCalculator.ts`) | `saba-qochqiani_loan-calculator` |
| მარიამ ცუცქირიძე | ვალუტის კონვერტერი (`currencyConverter.ts`) | `mariam-cucqiridze_currency-converter` |
| მარიამ ზაუტაშვილი | დეპოზიტის კალკულატორი (`depositCalculator.ts`) | `mariam-zautashvili_deposit-calculator` |

თითოეულ ბრენჩში მოცემულია:
- `01_individual_work/` — სტუდენტის ინდივიდუალური აპლიკაცია
- `02_integrated_project/` — ინტეგრირებული საბანკო დაშბორდი (სამივე მოდული ერთად)
- `info.md` — სტუდენტის ინფორმაცია

## წინაპირობები

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) (22+ რეკომენდებულია)

## პროექტის გაშვების ინსტრუქცია

> **მნიშვნელოვანია:** რეპოზიტორიის მთავარ (root) დირექტორიაში `package.json` არ არსებობს. ბრძანებები (`npm install`, `npm run ...`) უნდა გაუშვათ კონკრეტული აპლიკაციის საქაღალდიდან (`01_individual_work` ან `02_integrated_project`).

### 1. რეპოზიტორიის კლონირება

```bash
git clone https://github.com/Kuby11/bta-project-ts.git
cd bta-project-ts
```

### 2. სასურველ ბრენჩზე გადასვლა

აირჩიეთ ერთ-ერთი ბრენჩი:

```bash
# სესხის კალკულატორი
git switch saba-qochqiani_loan-calculator

# ვალუტის კონვერტერი
git switch mariam-cucqiridze_currency-converter

# დეპოზიტის კალკულატორი
git switch mariam-zautashvili_deposit-calculator
```

### 3. აპლიკაციის გაშვება

#### ინდივიდუალური აპლიკაცია (`01_individual_work`)

```bash
cd 01_individual_work
npm install
npm run dev
```

#### ინტეგრირებული დაშბორდი (`02_integrated_project`)

```bash
cd 02_integrated_project
npm install
npm run dev
```

გაშვების შემდეგ ტერმინალში გამოჩნდება ლოკალური მისამართი (მაგ. `http://localhost:5173`), რომელიც გახსენით ბრაუზერში.

## დამატებითი ბრძანებები

აპლიკაციის საქაღალდეში (`01_individual_work` ან `02_integrated_project`) შეგიძლიათ გამოიყენოთ:

| ბრძანება | აღწერა |
| --- | --- |
| `npm run dev` | პროექტის გაშვება დეველოპმენტ რეჟიმში (Vite) |
| `npm run build` | TypeScript-ის შემოწმება და საბოლოო build-ის გენერაცია (`dist/`) |
| `npm run preview` | აწყობილი (`dist/`) ვერსიის ლოკალური ნახვა |
| `npm run typecheck` | მხოლოდ TypeScript-ის ტიპების შემოწმება |

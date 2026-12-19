# MONEYWISE — Make Every Rupee Count

A local-first personal finance and pocket-money tracker for learning healthy money habits. MONEYWISE is designed around Indian Rupees (INR), with a dark forest-green interface and a responsive layout.

> **Privacy-first:** transaction and savings records stay in the browser's `localStorage`. There is no account, backend, database, or financial-data upload.

## Run MONEYWISE

1. Download or clone this repository.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox, or Safari).
3. The app opens directly; no build step or installation is required.
4. The starter workspace contains clearly fictional sample entries. Use **Settings → Remove sample records** to clear them.

For the best results, run it through a local static server or GitHub Pages. The app is also designed to work when opened directly as a file.

## Mandatory project requirements

| Requirement | Implementation |
| --- | --- |
| F1 — Add an entry | Add income or expense records; required fields, positive amount, valid calendar date, no future dates, and matching categories are checked. |
| F2 — Saved history | Records are sorted newest first and saved in browser `localStorage`, surviving refresh and browser restarts in the same browser profile. |
| F3 — Edit and delete | Transactions can be edited or deleted. Dashboard totals, charts, goals, reports, and insights re-render after changes. |
| F4 — Filter or search | Search by note/category and filter by type, category, preset date period, or custom date range. |
| F5 — Goal and dashboard | Dashboard totals, spending chart, user-created dated savings goals, and progress bars. |
| F6 — Smart alerts | Dynamic spending and goal messages, plus a date-aware inactivity alert based on the most recent entry. |

## Additional features

- **Virtual Piggy Bank:** a visual progress jar representing savings across goals.
- **Achievement Badges:** milestones such as first entry, first ₹100 saved, completed goal, and Smart Spender.
- **MoneyWise Buddy:** a friendly dashboard companion with a contextual tip; the Money Coach provides more detail.
- **Money Learning Zone:** short lessons and an interactive quiz.
- **Dream Wishlist:** track wanted items, estimated prices, priorities, and convert an item into a savings goal.
- **Weekly Money Report:** compares recorded income, expenses, and savings contributions over the last seven days.
- Monthly MONEYWISE Wrapped, analytics, savings challenges, dark/light theme, CSV export, JSON backup, and reset controls.

## Repository structure

```text
MONEYWISE/
├── .github/
│   └── workflows/
│       ├── pages.yml          # Deploy to GitHub Pages
│       └── quality.yml        # Syntax and smoke checks
├── assets/
│   └── logo.svg               # MONEYWISE logo asset
├── tests/
│   └── smoke-check.js         # Dependency-free project checks
├── .gitignore
├── .nojekyll
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── index.html                 # Application entry point
├── script.js                  # App logic and local data handling
└── style.css                  # Responsive green/dark UI
```

## Dependencies

MONEYWISE uses these browser libraries from public CDNs:

- [Chart.js 4.4.7](https://www.chartjs.org/) — charts.
- [Lucide 0.468.0](https://lucide.dev/) — interface icons.
- [Google Fonts](https://fonts.google.com/) — DM Sans and Manrope.

The application itself has no npm runtime dependencies and no build process. An internet connection is needed to load those hosted libraries/fonts. Core transaction and savings features remain available if a CDN is unavailable, though charts/icons/fonts may be limited.

## Publish with GitHub Pages

1. Create a new **public** or **private** repository on GitHub named `moneywise` (or another name you prefer).
2. Upload or push the complete contents of this folder to the repository's root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions**.
5. The included `pages.yml` workflow deploys the static site. When it finishes, GitHub displays the published URL in the Pages settings.

### Push from your computer

Install Git, open a terminal in this folder, and run:

```bash
git init
git add .
git commit -m "Initial MONEYWISE project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/moneywise.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username and use the repository URL GitHub gives you. Never put a GitHub password or personal access token in project files.

## Data, privacy, and limitations

- Data is stored under the browser key `cashflow.v1` in `localStorage`.
- Data belongs to the current browser profile and device; it does not automatically sync between devices.
- Clearing browser/site data can erase records. Use **Settings → Export all data as JSON** for a backup.
- Anyone with access to the same unlocked browser profile may be able to view the data. Avoid entering sensitive account details.
- Goal contributions allocate money already recorded/saved; they are not new income and do not change the cash balance.
- MONEYWISE is an educational tracker, not a bank, payment service, investment service, or financial adviser.

## Checks

With Node.js installed, run:

```bash
npm test
```

This checks JavaScript syntax and verifies that the key feature and repository files are present. It does not replace manual browser testing.

## License

Released under the MIT License. See [LICENSE](LICENSE).

# Contributing to MONEYWISE

Thanks for helping improve MONEYWISE.

## Before making a change
- Keep the app local-first: never send financial records to a server.
- Preserve the six mandatory requirements (F1–F6) described in the README.
- Keep the interface responsive and ensure cards in the same grid row align consistently.
- Avoid collecting sensitive personal or banking information.

## Development
1. Fork or clone the repository.
2. Edit `index.html`, `style.css`, or `script.js` as needed.
3. Run `npm test` (requires Node.js).
4. Open `index.html` in a browser and manually test the affected flows.
5. Submit a pull request describing the change and how it was tested.

## Suggested manual checks
- Add valid income and expense records.
- Confirm blank, negative, impossible-date, and future-date values are rejected.
- Refresh and reopen the browser; confirm records remain.
- Edit and delete records; confirm totals, charts, progress and alerts refresh.
- Test category, type, search, and custom date-range filters.
- Create a dated goal and verify progress and daily target messaging.
- Check desktop and mobile layouts, including equal-height challenge cards.

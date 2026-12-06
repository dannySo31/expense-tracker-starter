# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project context

This is the starter project for a Claude Code course: a React expense tracker that **intentionally** has a bug, poor UI and messy code, all of which get fixed over the course of it. Expect the code to need cleaning up. Don't assume the current patterns are the conventions to follow.

## Commands

```bash
npm install       # required first; `vite` is not found until dependencies are installed
npm run dev       # Vite dev server at http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the built dist/
npm run lint      # ESLint (flat config, eslint.config.js)
```

No test framework is set up yet, so there's no test command.

## Architecture

- Built with Vite and React 19, in plain JavaScript/JSX (no TypeScript), with no router, state library or backend.
- The whole app is one component, `src/App.jsx`. It holds all state in `useState`: the transactions list (hard-coded seed data, not saved anywhere, so it resets on reload), the add-transaction form fields and the two filter selects. Totals, balance and the filtered list are worked out from that state on every render.
- The category list is hard-coded in `App.jsx` and used by both the add form and the category filter.
- Styling: global styles are in `src/index.css`, component styles in `src/App.css` (plain CSS classes such as `summary-card`, `income-amount` and `expense-amount`).

## Known data-model gotcha

Transaction `amount` values are stored as **strings**, both in the seed data and when the form input adds a new transaction. The totals use `reduce((sum, t) => sum + t.amount, 0)`, so the numbers get joined together as text instead of added up. Any fix or new feature that does arithmetic on amounts has to turn them into numbers first.

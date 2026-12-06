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
- `src/App.jsx` is the parent. It owns the transactions list in `useState` (hard-coded seed data, not saved anywhere, so it resets on reload) and the `addTransaction` and `deleteTransaction` functions, and renders three child components from `src/components/`:
  - `Summary.jsx`: takes `transactions` and works out income, expense and balance totals on every render.
  - `TransactionForm.jsx`: keeps its own form field state, builds the new transaction (id, today's date) on submit and passes it to the `onAdd` prop.
  - `TransactionList.jsx`: takes `transactions`, keeps its own type and category filter state, and renders the filtered table. Each row has a Delete button (`.delete-btn`) that asks for confirmation with `window.confirm`, then calls the `onDelete` prop with the transaction's id.
- State lives where it's used: only the transactions list is shared, so it's the only state in `App`. Form fields and filters stay local to their components.
- The category list is a module-level constant in `App.jsx`, passed as the `categories` prop to both the form and the list.
- Styling: global styles are in `src/index.css`, component styles in `src/App.css` (plain CSS classes such as `summary-card`, `income-amount` and `expense-amount`). The components use those class names; there are no per-component stylesheets.

## Data model

A transaction is `{ id, description, amount, type, category, date }`:
- `amount` is a **number**. The form input gives a string, so `TransactionForm` converts it with `Number()` before saving. Keep amounts numeric, or totals turn into joined-up text again.
- `type` is `"income"` or `"expense"`; `date` is a `YYYY-MM-DD` string.
- The "Freelance Work" seed entry is `type: "expense"` with category `salary`, which looks wrong but hasn't been changed.

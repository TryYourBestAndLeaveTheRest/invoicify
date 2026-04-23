# Invoicify - Invoice Management App

A responsive invoice management application built with React, TypeScript, Vite, Tailwind CSS v4, and Bun.

The app implements the required Stage 2 flows:
- Create, read, update, and delete invoices
- Save invoices as draft, then send/mark paid with status rules
- Filter invoices by status
- Toggle light and dark themes with persistence
- LocalStorage-based data persistence across reloads
- Responsive UI for mobile, tablet, and desktop

## Setup

### Prerequisites
- Bun (latest stable)

### Install and run
```bash
bun install
bun run dev
```

### Quality checks
```bash
bun run lint
bun run build
```

## Architecture

### Tech stack
- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- React Router for route-based pages
- Bun package/runtime tooling

### Project structure
- src/context: invoice and theme providers
- src/components: reusable UI components (cards, badges, form, modal, shell)
- src/pages: route-level views (list/detail/form)
- src/types: invoice domain types
- src/utils: persistence, formatting, and validation helpers
- src/data: initial seed invoice data

### Routing
- /: invoice list and filter
- /invoice/new: create invoice form
- /invoice/:id: invoice detail
- /invoice/:id/edit: edit invoice form

### State and persistence
- Invoice data is stored in LocalStorage and hydrated on app startup
- Theme preference is stored in LocalStorage and applied globally via data-theme

## Trade-offs

- LocalStorage was chosen for fast delivery and zero backend dependency.
- React Context + hooks was chosen instead of Redux to keep complexity low for the current scope.
- Draft save allows incomplete data to satisfy draft workflow; full validation is enforced for non-draft submit flows.

## Accessibility Notes

- Semantic sections and headings are used in each page.
- Form controls are paired with labels.
- Interactive controls use button elements.
- Delete confirmation modal:
  - has dialog semantics
  - traps keyboard focus
  - closes with Escape
  - supports keyboard navigation
- Color palette was tuned for readable contrast in light and dark themes.

## Improvements Beyond Requirements

- Type-safe invoice domain model and helper utilities.
- Defensive LocalStorage parsing to avoid app crashes on malformed cached values.
- Reusable UI components for maintainability and easier extension.

## Possible Next Iterations

1. Add unit/component tests (Vitest + React Testing Library).
2. Add backend sync (Node/Express or Next.js API routes) with optimistic UI.
3. Add richer interactions (toasts, subtle transitions, and keyboard shortcuts).

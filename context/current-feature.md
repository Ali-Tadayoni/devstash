# Current Feature

_None — awaiting next feature._

## Status

## Goals

## Notes

## History

- Initial Next.js setup (Next.js 16, React 19, TypeScript, Tailwind CSS v4, ESLint)
- Project setup and boilerplate cleanup
- Dashboard UI Phase 1 — shadcn/ui initialized (nova preset, button + input), dark mode default, `/dashboard` route with TopBar (logo, search with ⌘K, New Collection, New Item — display only) and sidebar/main placeholders
- Dashboard UI Phase 2 — `AppSidebar` with collapsible Types section (7 colored type links to `/items/TYPE` with counts) and Collections section (Favorites with star badges, Recent sorted by `updatedAt`), user avatar footer (name, email, settings), drawer toggle in TopBar, mobile sheet drawer via shadcn `sidebar`/`sheet`, cookie-persisted open state, `useSyncExternalStore`-based `useIsMobile`
- Dashboard UI Phase 3 — dashboard main area via shadcn `card`/`badge`: `StatsCards` (items, collections, favorite items, favorite collections with type-tinted icons), `CollectionCard` grid (6 most-recent by `updatedAt`, favorite star, item count, clamped description, links to `/collections/:id`), shared `ItemRow` (left type-color bar, type icon chip, pin/favorite indicators, tag badges, short date) used for Pinned section (filter `isPinned`) and Recent section (10 items by `updatedAt`)

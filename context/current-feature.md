# Current Feature

Dashboard UI Phase 1

## Status

Completed

## Goals

Phase 1 of 3 for the dashboard UI layout. See @context/features/dashboard-phase-1-spec.md and @context/screenshots/dashboard-ui-main.png for reference.

- ShadCN UI initialization and components
- ShadCN component installation
- Dashboard route at `/dashboard`
- Main dashboard layout and any global styles
- Dark mode by default
- Top bar with search and new item button (display only)
- Placeholder for sidebar and main area — just an `h2` with "Sidebar" and "Main" for now

## Notes

- Phase 2 and Phase 3 specs available at @context/features/dashboard-phase-2-spec.md and @context/features/dashboard-phase-3-spec.md
- Mock data at @src/lib/mock-data.ts

## History

- Initial Next.js setup (Next.js 16, React 19, TypeScript, Tailwind CSS v4, ESLint)
- Project setup and boilerplate cleanup
- Dashboard UI Phase 1 — shadcn/ui initialized (nova preset, button + input), dark mode default, `/dashboard` route with TopBar (logo, search with ⌘K, New Collection, New Item — display only) and sidebar/main placeholders

# DevStash — Project Overview

> A developer knowledge hub for snippets, commands, prompts, notes, files, images, links, and custom types.

---

## 1. Problem

Developers keep their essentials scattered across too many tools:

- 📄 Code snippets in VS Code or Notion
- 💬 AI prompts in chat histories
- 📁 Context files buried in project folders
- 🔖 Useful links in browser bookmarks
- 📚 Docs in random folders
- ⌨️ Commands in `.txt` files or bash history
- 🧩 Project templates in GitHub gists

The result: constant context switching, lost knowledge, and inconsistent workflows.

**DevStash** is one fast, searchable, AI-enhanced hub for all dev knowledge and resources.

---

## 2. Target Users

| Persona | Primary Needs |
| --- | --- |
| **Everyday Developer** | Fast capture/recall of snippets, prompts, commands, links |
| **AI-first Developer** | Organize prompts, contexts, workflows, system messages |
| **Content Creator / Educator** | Store code blocks, explanations, course notes |
| **Full-stack Builder** | Collect patterns, boilerplates, API examples |

---

## 3. Features

### A. Items & Item Types

Every stored record is an **Item**. Items belong to a **Type**. Users can create custom types later; v1 ships with these non-editable system types:

| Type | Icon | Color | Content | Pro-only |
| --- | --- | --- | --- | --- |
| Snippet | `Code` | `#3b82f6` (blue) | text | — |
| Prompt | `Sparkles` | `#8b5cf6` (purple) | text | — |
| Command | `Terminal` | `#f97316` (orange) | text | — |
| Note | `StickyNote` | `#fde047` (yellow) | text | — |
| Link | `Link` | `#10b981` (emerald) | url | — |
| File | `File` | `#6b7280` (gray) | file | ✅ |
| Image | `Image` | `#ec4899` (pink) | file | ✅ |

A type resolves to one of three content modes: **text**, **url**, or **file**.

Type pages live at `/items/[type]` (e.g. `/items/snippets`, `/items/prompts`). Items open in a quick-access drawer for fast create/edit.

### B. Collections

Users group items into **Collections**. An item may belong to **multiple** collections (many-to-many via join table).

Examples:
- *React Patterns* — snippets + notes
- *Context Files* — files
- *Python Snippets* — snippets

### C. Search

Global search across **content**, **tags**, **titles**, and **types**.

### D. Authentication

- Email / password
- GitHub OAuth

Handled by [NextAuth v5](https://authjs.dev/).

### E. Other Features

- Favorite collections and items
- Pin items to top
- "Recently used" shelf
- Import code from a file
- Markdown editor for text types
- File upload for `file` / `image` types
- Export data (JSON / ZIP) — **Pro**
- Dark mode default, light mode optional
- Add/remove items to/from multiple collections in a single action
- See which collections an item belongs to

### F. AI Features — Pro Only

- AI auto-tag suggestions
- AI summaries
- "Explain this code"
- Prompt optimizer

Model: `gpt-5-nano` via OpenAI API.

---

## 4. Data Model

### 4.1 ER Diagram

```mermaid
erDiagram
    USER ||--o{ ITEM : owns
    USER ||--o{ COLLECTION : owns
    USER ||--o{ ITEMTYPE : "owns custom"
    ITEMTYPE ||--o{ ITEM : categorizes
    ITEM ||--o{ ITEMCOLLECTION : ""
    COLLECTION ||--o{ ITEMCOLLECTION : ""
    COLLECTION }o--|| ITEMTYPE : "defaultType"
    ITEM }o--o{ TAG : tagged

    USER {
        string id PK
        bool   isPro
        string stripeCustomerId
        string stripeSubscriptionId
    }
    ITEM {
        string   id PK
        string   title
        enum     contentType "text|file"
        string   content
        string   fileUrl
        string   fileName
        int      fileSize
        string   url
        string   description
        bool     isFavorite
        bool     isPinned
        string   language
        datetime createdAt
        datetime updatedAt
    }
    ITEMTYPE {
        string id PK
        string name
        string icon
        string color
        bool   isSystem
    }
    COLLECTION {
        string   id PK
        string   name
        string   description
        bool     isFavorite
        string   defaultTypeId FK
        datetime createdAt
        datetime updatedAt
    }
    ITEMCOLLECTION {
        string   itemId FK
        string   collectionId FK
        datetime addedAt
    }
    TAG {
        string id PK
        string name
    }
```

### 4.2 Prisma Schema (draft)

> Not final — schema will evolve through migrations. **Never** use `db push` against a shared DB; always author a migration.

```prisma
// schema.prisma

enum ContentType {
  TEXT
  FILE
}

model User {
  id                   String   @id @default(cuid())
  email                String   @unique
  name                 String?
  image                String?
  isPro                Boolean  @default(false)
  stripeCustomerId     String?  @unique
  stripeSubscriptionId String?  @unique

  items       Item[]
  collections Collection[]
  itemTypes   ItemType[]       // user-created custom types

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  // NextAuth relations (Account, Session, etc.) added by adapter
}

model Item {
  id          String      @id @default(cuid())
  title       String
  contentType ContentType @default(TEXT)
  content     String?     // text body (null when file)
  fileUrl     String?     // R2 URL (null when text)
  fileName    String?
  fileSize    Int?
  url         String?     // for link type
  description String?
  isFavorite  Boolean     @default(false)
  isPinned    Boolean     @default(false)
  language    String?     // syntax hint for code

  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  itemTypeId String
  itemType   ItemType @relation(fields: [itemTypeId], references: [id])

  collections ItemCollection[]
  tags        Tag[]            @relation("ItemTags")

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId])
  @@index([itemTypeId])
}

model ItemType {
  id       String  @id @default(cuid())
  name     String
  icon     String  // lucide icon name
  color    String  // hex
  isSystem Boolean @default(false)

  userId String? // null for system types
  user   User?   @relation(fields: [userId], references: [id], onDelete: Cascade)

  items              Item[]
  defaultForCollections Collection[] @relation("CollectionDefaultType")

  @@unique([userId, name])
}

model Collection {
  id          String  @id @default(cuid())
  name        String
  description String?
  isFavorite  Boolean @default(false)

  userId        String
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  defaultTypeId String?
  defaultType   ItemType? @relation("CollectionDefaultType", fields: [defaultTypeId], references: [id])

  items ItemCollection[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId])
}

model ItemCollection {
  itemId       String
  collectionId String
  addedAt      DateTime @default(now())

  item       Item       @relation(fields: [itemId], references: [id], onDelete: Cascade)
  collection Collection @relation(fields: [collectionId], references: [id], onDelete: Cascade)

  @@id([itemId, collectionId])
  @@index([collectionId])
}

model Tag {
  id    String @id @default(cuid())
  name  String @unique
  items Item[] @relation("ItemTags")
}
```

---

## 5. Tech Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) / React 19 | SSR pages + dynamic components. API routes for backend work. Read local Next.js docs in `node_modules/next/dist/docs/` — this release has breaking changes vs. training data. |
| Language | TypeScript | Strict types across app and API. |
| Database | [Neon](https://neon.tech/) Postgres | Serverless Postgres. |
| ORM | [Prisma 7](https://www.prisma.io/) | Fetch latest docs before writing schema/queries. Migrations only — no `db push`. |
| Cache | Redis (possibly) | Deferred until needed. |
| File storage | [Cloudflare R2](https://developers.cloudflare.com/r2/) | For `file` / `image` items. |
| Auth | [NextAuth v5](https://authjs.dev/) | Email/password + GitHub OAuth. |
| AI | OpenAI `gpt-5-nano` | Auto-tag, summaries, explain, prompt optimizer. |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) | Dark-first, accessible primitives. |
| Payments | Stripe | For Pro subscriptions. |

> ⚠️ **Migrations rule**: all schema changes go through Prisma migrations — created and verified in dev, then applied to prod. Never mutate the database schema directly.

---

## 6. Monetization (Freemium)

| Capability | Free | Pro ($8/mo · $72/yr) |
| --- | --- | --- |
| Items | 50 total | Unlimited |
| Collections | 3 | Unlimited |
| System types | All except File / Image | All |
| File & image uploads | ❌ | ✅ |
| Custom types | ❌ (roadmap) | ✅ (roadmap) |
| Search | Basic | Basic |
| AI auto-tagging | ❌ | ✅ |
| AI code explanation | ❌ | ✅ |
| AI prompt optimizer | ❌ | ✅ |
| Export (JSON / ZIP) | ❌ | ✅ |
| Priority support | ❌ | ✅ |

> During development, **all users can access every feature**. Pro gating stays wired up but inactive until launch.

---

## 7. UI / UX

### General

- Modern, minimal, developer-focused aesthetic
- Dark mode by default, light mode optional
- Clean typography, generous whitespace
- Subtle borders and shadows
- Syntax highlighting for code blocks
- References: [Notion](https://www.notion.so/), [Linear](https://linear.app/), [Raycast](https://www.raycast.com/)

### Layout

- **Sidebar + main content**, sidebar collapsible
- **Sidebar**: item types (Snippets, Commands, …) + latest collections
- **Main**: grid of color-coded **Collection cards** (background color reflects the dominant item type). Items show under collections in color-coded cards (border color by type).
- Individual items open in a **quick-access drawer**

### Responsive

- Desktop-first, mobile-usable
- Sidebar becomes a drawer on mobile

### Micro-interactions

- Smooth transitions
- Hover states on cards
- Toast notifications for actions
- Loading skeletons

---

## 8. Routing Sketch

| Path | Purpose |
| --- | --- |
| `/` | Dashboard — recent items, favorites, collection grid |
| `/items/[type]` | All items of a given type (e.g. `/items/snippets`) |
| `/items/[type]/[id]` | Deep link into an item (opens drawer over the type page) |
| `/collections` | All collections |
| `/collections/[id]` | Single collection view |
| `/search` | Search results |
| `/settings` | Account, billing, theme |
| `/api/*` | Server routes (items, uploads, AI, Stripe webhooks) |

---

## 9. Open Questions

- Redis cache: needed at launch, or defer until we see real query patterns?
- Full-text search: Postgres `tsvector` vs. a dedicated search index?
- Custom types: MVP or v2?
- Team/shared stashes: roadmap item or out of scope?

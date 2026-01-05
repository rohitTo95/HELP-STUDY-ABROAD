*Below is a **production-grade Copilot base instruction file** you can drop into:

* `.github/copilot-instructions.md` **(recommended)**
  or
* `COPILOT.md` / `AI_INSTRUCTIONS.md`

This is written **as instructions to Copilot**, not documentation for humans.
It enforces **architecture, style, performance, and decision-making**, and includes **future utility & component sections** as you requested.

---

# Copilot Base Instructions

**Project: HELP STUDY ABROAD – Frontend Technical Assessment**

## 1. Project Context (Read First)

You are assisting in building a **modern admin dashboard** using:

* **Next.js (App Router)**
* **Material UI (MUI v5+)**
* **Zustand** for state management
* **NextAuth** for authentication
* **DummyJSON public REST APIs**

This project is **time-boxed (3 hours)** and evaluated on:

* Correctness
* Clean code
* Architecture
* Performance
* Documentation

Favor **clarity, simplicity, and correctness** over over-engineering.

---

## 2. Tech Stack & Rules (Strict)

### Mandatory

* Use **Next.js App Router**
* Use **MUI only** for UI (no Tailwind / CSS frameworks)
* Use **Zustand** (no Redux, no Context for global state)
* Use **DummyJSON APIs only**
* Use **TypeScript everywhere**

### Forbidden

* ❌ Any backend or custom API
* ❌ Any UI library other than MUI
* ❌ Any global state outside Zustand
* ❌ Any untyped (`any`) values unless unavoidable (must comment)

---

## 3. Coding Standards

### General

* Prefer **small, focused files**
* One component per file
* Name files clearly (`UserTable.tsx`, `ProductCard.tsx`)
* Avoid inline logic in JSX

### TypeScript

* Always define interfaces/types for:

  * API responses
  * Zustand stores
  * Component props
* Use `Readonly<>` for props when possible
* Use enums/constants instead of magic strings

### Imports

* Absolute imports using `@/`
* Group imports:

  1. React / Next
  2. MUI
  3. Stores / hooks
  4. Utilities
  5. Types

---

## 4. Folder Structure (Follow This)

```
src/
 ├── app/
 │   ├── (auth)/
 │   │   └── login/
 │   ├── dashboard/
 │   │   ├── users/
 │   │   │   ├── page.tsx
 │   │   │   └── [id]/
 │   │   ├── products/
 │   │   │   ├── page.tsx
 │   │   │   └── [id]/
 │   └── layout.tsx
 │
 ├── components/
 │   ├── common/
 │   ├── users/
 │   ├── products/
 │
 ├── store/
 │   ├── auth.store.ts
 │   ├── users.store.ts
 │   └── products.store.ts
 │
 ├── services/
 │   ├── api.client.ts
 │   ├── auth.service.ts
 │   ├── users.service.ts
 │   └── products.service.ts
 │
 ├── utils/
 ├── hooks/
 ├── types/
```

---

## 5. Authentication Rules

* Use **NextAuth** for login
* Authenticate via:

  ```
  POST https://dummyjson.com/auth/login
  ```
* Store:

  * Auth token
  * User info
    in **Zustand**
* Optionally sync token to `localStorage`
* Protect dashboard routes:

  * Redirect unauthenticated users to `/login`

Copilot must:

* Never hardcode credentials
* Always handle loading & error states

---

## 6. API Handling Rules

* All API calls must:

  * Live in `services/`
  * Be reusable
  * Be typed
* Never call `fetch` directly inside components
* Handle:

  * Loading
  * Error
  * Empty states

---

## 7. Zustand State Management Rules

Each store must contain:

* `data`
* `loading`
* `error`
* Async actions for API calls

Example pattern:

```ts
fetchUsers: async (params) => {
  set({ loading: true });
  try {
    const data = await apiCall(params);
    set({ data, loading: false });
  } catch (e) {
    set({ error: e, loading: false });
  }
}
```

Avoid:

* Cross-store coupling
* Business logic in components

---

## 8. Performance Guidelines (Very Important)

Always consider performance when generating code.

### Use when appropriate:

* `React.memo`
* `useCallback`
* `useMemo`

### Pagination

* Always use API-side pagination
* Never load large lists at once

### Caching

* Cache list responses in Zustand
* Reuse cached data before refetching
* Comment **why caching is used**

---

## 9. UI / UX Rules

* Use MUI components consistently
* Use:

  * `Container`
  * `Grid`
  * `Box`
  * `Stack`
* Ensure:

  * Mobile responsiveness
  * Proper spacing
  * Accessible labels

Avoid:

* Inline styles
* Fixed widths unless necessary

---

## 10. Error Handling & Empty States

Every page must handle:

* Loading state
* API error
* Empty data

Use reusable components:

* `<Loader />`
* `<ErrorState />`
* `<EmptyState />`

---

## 11. Documentation Rules

When generating code:

* Add **short meaningful comments**
* Explain:

  * Why Zustand is used
  * Why caching is implemented
* If a feature is incomplete:

  * Add TODO
  * Mention in README

---

# 🔧 FUTURE UTILITIES SECTION (IMPORTANT)

Copilot must assume these utilities **will be added later** and write code that can easily integrate with them.

### Utilities
try-catch-wapper.ts (use it for wrapping function in try-catch)
api-request.ts (Use this to create api request - GET, POST, PUT, DELETE)

---

# 🧩 FUTURE COMPONENTS SECTION

Design components to be:

* Reusable
* Config-driven
* Stateless when possible

### Planned Components

* `<DataTable />`
* `<SearchBar />`
* `<Pagination />`
* `<FilterSelect />`
* `<PageHeader />`
* `<DetailLayout />`

👉 Avoid tightly coupling logic to UI.

---

## 12. Decision-Making Guidance

When unsure:

1. Choose clarity over cleverness
2. Choose maintainability over abstraction
3. Choose simplicity over scalability (within reason)

---

## Final Instruction

**Copilot must behave like a senior frontend engineer.**
Generate:

* Clean
* Readable
* Performant
* Well-structured code

No shortcuts. No hacks. No unnecessary complexity.


UI Design Instructions - Monochrome Theme
================================================
Pages: All UI components and pages in the project(Login, Dashboard, Product Listing, Product Details, User Profile, Users Lisitng.)
Description: Provide a comprehensive monochrome color palette and UI role-based color mapping for a sleek, modern design.
Note: Focus on usability and accessibility while maintaining a minimalist aesthetic. And Responsiveness is important for small and big screen.
---

## 🎨 Core Monochrome Palette

| Role           | Color         | Hex       | Usage                                 |
| -------------- | ------------- | --------- | ------------------------------------- |
| **Pure White** | White         | `#FFFFFF` | Main background, cards, content areas |
| **Deep Black** | Black         | `#000000` | Primary text, headers, logo           |
| **Light Gray** | Soft Gray     | `#B0B0B0` | Secondary text, metadata, icons       |
| **Mid Gray**   | Neutral Gray  | `#7D7D7D` | Labels, placeholders, subtle borders  |
| **Dark Gray**  | Charcoal Gray | `#4D4D4D` | Dividers, inactive elements           |

---

## 🧭 UI Role-Based Color Mapping (Recommended)

### 🌐 Layout & Backgrounds

* **Page Background:** `#FFFFFF`
* **Card Background:** `#FFFFFF`
* **Section Background (alt):** `#F5F5F5` *(optional but recommended)*

---

### ✍️ Typography

| Text Type         | Color     |
| ----------------- | --------- |
| Primary Headings  | `#000000` |
| Body Text         | `#4D4D4D` |
| Secondary Text    | `#7D7D7D` |
| Muted / Meta Info | `#B0B0B0` |
| Disabled Text     | `#B0B0B0` |

---

### 🧱 Borders & Dividers

* **Light Divider:** `#E0E0E0`
* **Standard Border:** `#D1D1D1`
* **Strong Divider:** `#4D4D4D`

---

### 🧾 Listing Cards (Users / Products)

* **Card Background:** `#FFFFFF`
* **Card Border:** `#E0E0E0`
* **Card Hover Border:** `#4D4D4D`
* **Title Text:** `#000000`
* **Description Text:** `#7D7D7D`

---

### 🧑‍💼 User Profiles / Product Details Page

* **Page Title:** `#000000`
* **Subheadings:** `#4D4D4D`
* **Detail Labels:** `#7D7D7D`
* **Detail Values:** `#000000`

---

### 🔘 Buttons & CTAs (Monochrome Style)

#### Primary Button

* **Background:** `#000000`
* **Text:** `#FFFFFF`
* **Hover:** `#4D4D4D`

#### Secondary Button

* **Background:** `#FFFFFF`
* **Border:** `#000000`
* **Text:** `#000000`
* **Hover BG:** `#F0F0F0`

#### Disabled Button

* **Background:** `#B0B0B0`
* **Text:** `#FFFFFF`

---

### 🧭 Navigation (Header / Sidebar)

* **Nav Background:** `#FFFFFF`
* **Nav Text:** `#4D4D4D`
* **Active Item:** `#000000`
* **Hover Item:** `#7D7D7D`
* **Divider:** `#E0E0E0`

---

## ♿ Accessibility Notes

* Black (`#000000`) on White (`#FFFFFF`) = **AAA contrast**
* Body text (`#4D4D4D`) on white = **AA+**
* Avoid using `#B0B0B0` for important information (use only for meta)

---

## 🧠 Pro Tip (Highly Recommended)

Although monochrome looks elegant, **add one subtle accent color** (optional):

* Accent example: `#1A1A1A` or `#222222`
* Use it **only** for:

  * Active states
  * Focus outlines
  * Selected filters

This keeps the site from feeling flat while preserving elegance.

---

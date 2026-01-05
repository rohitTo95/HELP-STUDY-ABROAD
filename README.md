# HELP STUDY ABROAD – Frontend Technical Assessment

## Project Overview

This project is a **modern admin dashboard application** built as a technical assessment to demonstrate practical skills in creating a responsive, efficient web application using Next.js, Zustand, Material-UI (MUI), and REST API integration. The application serves as an admin interface for managing users and products, with all data sourced from the public DummyJSON API.

### Key Features Implemented
- **Authentication System**: Secure login using NextAuth and DummyJSON API
- **Users Management**: List users with pagination and search, detailed user profiles
- **Products Management**: Grid layout with pagination, search, category filtering, and detailed product views
- **State Management**: Zustand for global state, including caching
- **UI/UX**: Fully responsive Material-UI components with monochrome theme
- **Performance**: Optimized with React.memo, useCallback, useMemo, and client-side caching

### Technologies Used
- **Next.js (App Router)**: For server-side rendering and routing
- **Material-UI (MUI v5+)**: For responsive UI components
- **Zustand**: For lightweight state management
- **NextAuth**: For authentication handling
- **DummyJSON API**: As the backend data source
- **TypeScript**: For type safety throughout the application

---

## Assessment Objectives Fulfillment

This README documents how each part of the technical assessment objectives has been implemented.

### Part 1: Frontend Development (2 Hours)

#### 1a. Authentication (30 minutes) ✅ COMPLETED
- **Admin Login Page**: Built using MUI components (`app/page.tsx`) with a clean, responsive form.
- **DummyJSON Auth API Integration**: Uses `POST https://dummyjson.com/auth/login` via NextAuth credentials provider (`app/api/auth/[...nextauth]/route.ts`).
- **NextAuth Implementation**: Handles authentication flow, session management, and JWT creation.
- **Token Storage**: Access token stored in Zustand state (`app/src/store/useAuthStore.ts`) with optional localStorage persistence.
- **Route Protection**: Dashboard routes protected with client-side redirects in `DashboardLayout` component (`app/src/components/layout/DashboardLayout.tsx`).
- **User Redirection**: Authenticated users redirected to `/users` dashboard; unauthenticated users redirected to login.

#### 1b. Users List + Single User View (45 minutes) ✅ COMPLETED
- **Users List Page**: Responsive MUI table (`app/users/page.tsx`) displaying name, email, gender, phone, and company.
- **Pagination**: API-side pagination using `limit` and `skip` parameters (default 10 items per page).
- **Search Functionality**: Real-time search via `GET https://dummyjson.com/users/search?q=...` with debounced input.
- **Single User Page**: Detailed view (`app/users/[id]/page.tsx`) showing full user profile with organized MUI layout.
- **Navigation**: "Back to Users" link provided for easy navigation.

#### 1c. Products List + Single Product View (45 minutes) ✅ COMPLETED
- **Products List Page**: Responsive MUI grid layout (`app/products/page.tsx`) showing image, title, price, category, and rating.
- **Pagination**: API-side pagination with configurable page sizes.
- **Search Bar**: Debounced search using `GET https://dummyjson.com/products/search?q=...`.
- **Category Filter**: Dropdown filter using `GET https://dummyjson.com/products/category/{category}` and category list from `GET https://dummyjson.com/products/category-list`.
- **Single Product Page**: Detailed view (`app/products/[id]/page.tsx`) with image gallery, description, specifications, and reviews.
- **Navigation**: "Back to Products" link provided.

### Part 2: State Management with Zustand (30 minutes) ✅ COMPLETED
- **Zustand Stores**: Three stores implemented:
  - `useAuthStore`: Manages authentication state, token, and user data
  - `useUserStore`: Handles users list data with caching
  - `useProductStore`: Manages products list data with caching
- **Async Actions**: All API calls wrapped in async store actions with loading/error states.
- **Why Zustand?**: Chosen for its simplicity, small footprint, built-in async support, and ease of use compared to Redux for small-to-medium applications. It provides a lightweight alternative with less boilerplate while maintaining reactivity and persistence capabilities.

### Part 3: UI/UX & Optimization (30 minutes) ✅ COMPLETED

#### 3a. UI & Responsiveness ✅ COMPLETED
- **Material-UI Usage**: Entire UI built exclusively with MUI components (no other UI libraries used).
- **Responsive Design**: All pages (login, users list, products list, detail pages) are fully responsive using MUI's Grid system and breakpoints.
- **Monochrome Theme**: Implemented a sleek monochrome color palette as specified in the design instructions.

#### 3b. Performance Optimization ✅ COMPLETED
- **React.memo**: Used for `UserRow` and `ProductCard` components to prevent unnecessary re-renders.
- **useCallback & useMemo**: Applied to stabilize function references and memoize expensive computations.
- **API-side Pagination**: All list views use server-side pagination to avoid loading large datasets.

#### 3c. Client-Side Caching ✅ COMPLETED
- **Caching Implementation**: List results cached in Zustand stores with a 5-minute TTL (Time-To-Live).
- **Why Caching?**: Reduces network calls, improves user experience by providing instant responses for previously viewed data, and respects API rate limits.
- **Strategy**: Each query (limit, skip, search, category) generates a unique cache key. Cache is invalidated after TTL or manually via store actions.

---

## Why Zustand Was Chosen

Zustand was selected for state management because:
1. **Minimal Boilerplate**: Simple API with less code compared to Redux or Context API
2. **Small Footprint**: Lightweight library that doesn't bloat the bundle
3. **Built-in Async Support**: Handles async actions (API calls) natively in store actions
4. **Easy Persistence**: Middleware support for localStorage caching out of the box
5. **Better DX**: Intuitive selectors and state updates without action/reducer boilerplate
6. **Perfect for Test Projects**: Keeps focus on business logic, not framework complexity

All global state is managed through three Zustand stores:
- `useAuthStore` - Authentication state, user info, and token management
- `useUserStore` - Users list data with caching
- `useProductStore` - Products list data with caching

---

## Caching Strategy

To improve performance and reduce unnecessary API calls, **client-side list caching** is implemented:

### How it works:
- Each list query (users/products) is cached with a **5-minute TTL** (Time-To-Live)
- Query parameters (limit, skip, search, category) form the cache key
- When a user navigates back to a previously viewed page, the cached data is returned instantly
- After 5 minutes, the cache expires and fresh data is fetched from the API

### Benefits:
- **Reduces network calls** - Same query params = instant cached response
- **Faster navigation** - No loading spinners when returning to previously viewed pages
- **Better UX** - Perceived performance improvement
- **API respect** - Fewer requests = lower load on public API

### Implementation:
```typescript
// Cache is stored in Zustand state as a map of query strings to results + timestamps
// Before API call, we check: if (cache[key] && now - timestamp < CACHE_TTL) return cached;
// Otherwise, fetch from API and update cache
```

See [app/src/store/useUserStore.ts](app/src/store/useUserStore.ts) and [app/src/store/useProductStore.ts](app/src/store/useProductStore.ts) for detailed implementation.

---

## Authentication & Token Management

The app uses **DummyJSON's built-in auth API**:
- Users log in via `POST https://dummyjson.com/auth/login`
- Response includes an `accessToken` which is stored in `useAuthStore` and persisted to localStorage
- **Axios interceptor** automatically attaches the token to all API requests via `Authorization: Bearer <token>` header
- Unauthenticated users are redirected to the login page; authenticated users access the dashboard

---

## Project Structure

```
app/
├── page.tsx                          # Login page
├── users/
│   ├── page.tsx                      # Users list with pagination & search
│   └── [id]/
│       └── page.tsx                  # User detail page
├── products/
│   ├── page.tsx                      # Products list with pagination, search & category filter
│   └── [id]/
│       └── page.tsx                  # Product detail page (image gallery, specs)
├── profile/
│   └── page.tsx                      # User profile page
└── src/
    ├── components/
    │   ├── common/                   # UIStates (Loading, Error, Empty)
    │   ├── auth/
    │   │   └── SessionProvider.tsx   # NextAuth session provider
    │   ├── layout/
    │   │   └── DashboardLayout.tsx   # Protected layout with navbar & logout
    │   └── ThemeRegistry/
    │       └── ThemeRegistry.tsx     # MUI theme provider
    ├── store/
    │   ├── useAuthStore.ts           # Authentication state + token management
    │   ├── useUserStore.ts           # Users list with caching
    │   └── useProductStore.ts        # Products list with caching
    ├── hooks/
    │   └── useDebounce.ts            # Debounce hook for search inputs
    ├── types/
    │   ├── auth.ts                   # Auth types
    │   ├── user.ts                   # User types
    │   └── product.ts                # Product types
    └── utils/
        ├── api-request.ts            # Axios wrapper with token interceptor
        └── try-catch-wrapper.ts      # Error handling utility
```

---

## Performance Optimizations

The app implements several React performance patterns:
- **React.memo** - Memoized components (UserRow, ProductCard) prevent unnecessary re-renders
- **useCallback** - Stable function references for load & handlers
- **useMemo** - Memoized content markup to avoid re-rendering heavy components
- **Zustand selectors** - Subscribe only to needed state slices, not the entire store
- **Debouncing** - useDebounce hook delays API calls while user is typing
- **API-side pagination** - Never load all items at once; use limit/skip parameters

---

## API Integration

All data comes from **DummyJSON public API**:
- Users: `https://dummyjson.com/users`
- Products: `https://dummyjson.com/products`
- Authentication: `https://dummyjson.com/auth/login`

API calls are wrapped in a custom `api-request` utility that handles errors, timeouts, and token injection.

---

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Demo Credentials
- Username: `emilys`
- Password: `emilyspass`

---

## Completion Status

All assessment objectives have been **fully implemented** and are functional:
- ✅ Authentication system with NextAuth and Zustand
- ✅ Users list and detail pages with pagination and search
- ✅ Products list and detail pages with pagination, search, and category filtering
- ✅ Zustand state management with caching
- ✅ Material-UI responsive design
- ✅ Performance optimizations
- ✅ Client-side caching strategy

The project prioritizes **correctness, clean code, organization, and responsive UI** as specified in the objectives.

---

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - Next.js features and API
- [React Hooks](https://react.dev/reference/react/hooks) - React hooks reference
- [Zustand](https://github.com/pmndrs/zustand) - State management library
- [Material-UI](https://mui.com) - Component library
- [DummyJSON](https://dummyjson.com) - Mock REST API

---

## Deployment

The easiest way to deploy is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying-on-vercel) for more details.

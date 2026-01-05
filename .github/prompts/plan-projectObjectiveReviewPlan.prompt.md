# Project Objective Review Plan

## Overview
This plan documents the evaluation and next steps to bring the test project from its current ~80% completion to full alignment with the objective. Prioritized tasks are grouped into High / Medium / Low priorities with concrete implementation steps, acceptance criteria, and notes for the reviewer.

---

## Goals
- Ensure the project meets the proctor's objective for authentication (including nextAuth if required), REST integration with DummyJSON, Zustand-based state management, MUI UI, responsiveness, and basic optimizations.
- Improve code cleanliness, efficiency, and add missing documentation/comments for test evaluation.

---

## Priority Tasks (High)
1. Token handling & API auth
   - Add explicit `token` in `useAuthStore` and persist it.
   - Apply an axios interceptor or default header in `api-request.ts` to include `Authorization: Bearer <token>` when present.
   - Acceptance: Authenticated requests include the token header and protected behavior works in the app.

2. nextAuth 
   - Integrate nextAuth with Credentials provider that calls DummyJSON auth and sets session/token.

---

## Priority Tasks (Medium)
3. Caching list results in stores
   - Implement a simple cache keyed by query params (limit/skip/search/category).
   - Return cached data when available, optionally revalidate in background with TTL.
   - Add comments explaining why caching is used and its strategy (store TTL, invalidation policy).
   - Acceptance: Repeated queries for same params read from cache instead of re-requesting immediately.

4. Use selectors and avoid over-destructuring from Zustand
   - Replace usage like `const { users, fetchUsers } = useUserStore()` with multiple selectors to get stable references and minimize re-renders.
   - Acceptance: Store consumers re-render only when the pieces they subscribe to change.

---

## Priority Tasks (Low)
5. Typing and prop narrowing
   - Replace `any` with `User`/`Product` types in memoized components and props.
   - Ensure function prop types are precise.

6. Extract debounce into `useDebounce` hook
   - Reuse on both Users and Products pages.

7. Small UX & guard improvements
   - Guard product detail fields that may be absent in DummyJSON.
   - Add retry buttons in ErrorState components (optional).

8. README & comments
   - Add short sections: Why Zustand, caching strategy, and deviation note for nextAuth (if any).

---

## Implementation Steps (suggested order)
1. Implement token storage in `useAuthStore` and wire axios default headers or interceptor in `app/src/utils/api-request.ts`.
2. Add selector-based usage in `users` and `products` pages to ensure stable function references and fewer renders.
3. Add cache layer into `useUserStore` and `useProductStore` (in-memory keyed cache with TTL).
4. Extract debounce logic into `useDebounce` hook and replace duplicate code.
5. Add types to memoized components and tighten `any` usages.
6. Update README and add comments in stores explaining caching and reason for Zustand.
7. (Optional) Integrate nextAuth if proctor requires it; otherwise add deviation note.

---

## Acceptance Criteria
- All high-priority tasks implemented and tested manually.
- App redirects and protected routes still function after changes.
- Caching reduces repeat network calls for identical list queries.
- No unnecessary re-renders observed after switching to selectors.
- README has the required explanations.

---

## Notes
- Keep changes minimal and focused — this is a test project; aim for clarity and justification rather than production-level hardening.
- Use small commits per task so the proctor can review changes easily.

---

## Files Likely to Modify
- `app/src/store/useAuthStore.ts`
- `app/src/store/useUserStore.ts`
- `app/src/store/useProductStore.ts`
- `app/src/utils/api-request.ts`
- `app/users/page.tsx`
- `app/products/page.tsx`
- `app/src/components/common/UIStates.tsx` (add retry)
- `README.md`

---

End of plan.

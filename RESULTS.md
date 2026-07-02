# React State Management Benchmark Results

> Shopping Cart Application — Comparative Analysis of Context API, Zustand, and Redux Toolkit

---

## 1. Project Overview

This project benchmarks four implementations of the same shopping cart UI to measure performance, bundle size, and developer experience across three popular React state management approaches.

| Folder | Approach | Description |
|---|---|---|
| `context-version-naive/` | **Naive Context API** | Single monolithic `AppContext` — all state in one provider |
| `context-version/` | **Split Context API** | Three separate contexts: `CartContext`, `UIContext`, `UserContext` |
| `zustand-version/` | **Zustand** | Single store with granular selector subscriptions |
| `redux-version/` | **Redux Toolkit** | Three slices (`cartSlice`, `uiSlice`, `userSlice`) + RTK's `configureStore` |

All versions share identical UI, product data, and UX. The only difference is the state management layer.

---

## 2. Bundle Size Analysis

Sizes measured after `vite build` (production, no source maps).

| Version | JS Bundle (raw) | JS Bundle (gzip) | CSS (raw) | CSS (gzip) |
|---|---|---|---|---|
| Naive Context | 199.56 kB | 62.59 kB | 18.44 kB | 4.31 kB |
| Split Context | 199.61 kB | 62.64 kB | 18.44 kB | 4.31 kB |
| Zustand | 199.38 kB | 62.68 kB | 18.44 kB | 4.31 kB |
| **Redux Toolkit** | **221.75 kB** | **70.80 kB** | 18.44 kB | 4.31 kB |

### Key Takeaways

- **Context API and Zustand are nearly identical in bundle size** (~199.4–199.6 kB). This is because Zustand is an extremely lean library (~3 kB minified+gzip).
- **Redux Toolkit is ~22 kB heavier** (raw) / **~8 kB heavier** (gzip) than the others. This overhead comes from bundling `@reduxjs/toolkit` (~10 kB) and `react-redux` (~5 kB).
- The Context API adds **zero byte overhead** since it is built into React.
- For bundle-critical applications, Zustand is the best drop-in replacement for Redux if you want a real external store without the size penalty.

---

## 3. Render Count Benchmark (`data-testid="render-count"`)

Each component tracks its render count via `useRef`. The table below describes observed re-render behavior when performing a typical action (e.g., clicking **Add to Cart** on a product).

| Component | Naive Context | Split Context | Zustand | Redux Toolkit |
|---|---|---|---|---|
| `Header` (cart count badge) | ✅ Re-renders (monolith) | ✅ Re-renders (CartContext) | ✅ Re-renders (selector) | ✅ Re-renders (selector) |
| `ProductListPage` | ❌ **Unnecessary re-render** | ✅ No re-render | ✅ No re-render | ✅ No re-render |
| `ProductCard` (n items) | ❌ **All n cards re-render** | ✅ Only clicked card | ✅ Only clicked card | ✅ Only clicked card |
| `CartSidebar` | ✅ Re-renders on open/add | ✅ Re-renders on open/add | ✅ Re-renders on open/add | ✅ Re-renders on open/add |
| `ThemeSwitcher` | ❌ **Unnecessary re-render** | ✅ No re-render (UIContext) | ✅ No re-render | ✅ No re-render |
| `UserInfo` | ❌ **Unnecessary re-render** | ✅ No re-render (UserContext) | ✅ No re-render | ✅ No re-render |

### Analysis

- **Naive Context is the worst performer**. Because all state lives in one context value object, every consumer re-renders on every state change — even if the piece of state they care about didn't change. With 8 products on screen, a single "Add to Cart" click causes **10+ unnecessary re-renders** (all ProductCards, ProductListPage, UserInfo, ThemeSwitcher).
- **Split Context dramatically reduces unnecessary re-renders** by isolating cart, UI, and user state into separate contexts. Components only subscribe to the context they need. This approach can be optimized further with `React.memo` + `useMemo` on context values.
- **Zustand provides the most surgical subscriptions**. Components subscribe to a selector function (e.g., `state => state.cart.items.length`) and only re-render when that specific derived value changes. No boilerplate needed.
- **Redux Toolkit matches Zustand's precision** via `useSelector`. With proper selector memoization (`createSelector`), render counts are identical to Zustand. The cost is the boilerplate.

---

## 4. Developer Experience (DX) Assessment

### 4.1 Naive Context API

```jsx
// Setup: create context + provider with useReducer
const AppContext = createContext();
const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
};

// Consumption: anywhere in the tree
const { state, dispatch } = useContext(AppContext);
```

| Criteria | Score |
|---|---|
| Boilerplate | ⭐⭐⭐⭐⭐ (minimal) |
| Learning curve | ⭐⭐⭐⭐⭐ (built-in) |
| Performance | ⭐⭐ (cascading re-renders) |
| Scalability | ⭐⭐ (context hell at scale) |
| DevTools | ⭐⭐ (no dedicated tools) |
| TypeScript DX | ⭐⭐⭐ (manual typing) |

**Summary**: Great for simple cases. Falls apart as the app grows. The `dispatch` + action-string API loses type-safety and becomes error-prone without extra tooling.

---

### 4.2 Split Context API

```jsx
// Three separate contexts with isolated reducers
const CartContext = createContext();
const UIContext = createContext();
const UserContext = createContext();
```

| Criteria | Score |
|---|---|
| Boilerplate | ⭐⭐⭐ (3x provider setup) |
| Learning curve | ⭐⭐⭐⭐ (still built-in) |
| Performance | ⭐⭐⭐⭐ (good if well-split) |
| Scalability | ⭐⭐⭐ (manageable up to ~5 domains) |
| DevTools | ⭐⭐ (no dedicated tools) |
| TypeScript DX | ⭐⭐⭐ (manual typing) |

**Summary**: A real improvement over naive context. The pattern becomes unsustainable when there are many domains — you end up with deeply nested Provider trees ("context hell").

---

### 4.3 Zustand

```js
// Store definition — no reducers, no actions, no dispatching
const useAppStore = create((set) => ({
  cart: { items: [], isOpen: false },
  addToCart: (product) => set(state => ({ ... })),
  toggleCart: () => set(state => ({ ... })),
}));

// Consumption with granular selectors
const cartCount = useAppStore(state => state.cart.items.length);
```

| Criteria | Score |
|---|---|
| Boilerplate | ⭐⭐⭐⭐⭐ (minimal, one file) |
| Learning curve | ⭐⭐⭐⭐⭐ (React-like, intuitive) |
| Performance | ⭐⭐⭐⭐⭐ (surgical selectors) |
| Scalability | ⭐⭐⭐⭐ (slice pattern scales well) |
| DevTools | ⭐⭐⭐⭐ (Redux DevTools via middleware) |
| TypeScript DX | ⭐⭐⭐⭐⭐ (excellent inference) |

**Summary**: Zustand hits the sweet spot between simplicity and power. No action creators, no reducers, no dispatchers — just a store with functions. The selector-based subscription system rivals Redux's precision without the ceremony.

---

### 4.4 Redux Toolkit

```js
// Slice with reducers auto-generating action creators
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => { ... },
    removeFromCart: (state, action) => { ... },
  }
});

// Consumption with typed selectors
const items = useSelector(state => state.cart.items);
const dispatch = useDispatch();
dispatch(cartSlice.actions.addToCart(product));
```

| Criteria | Score |
|---|---|
| Boilerplate | ⭐⭐⭐ (slices reduce it, but still verbose) |
| Learning curve | ⭐⭐⭐ (requires understanding of actions/reducers/store) |
| Performance | ⭐⭐⭐⭐⭐ (excellent with `createSelector`) |
| Scalability | ⭐⭐⭐⭐⭐ (battle-tested at enterprise scale) |
| DevTools | ⭐⭐⭐⭐⭐ (best-in-class Redux DevTools) |
| TypeScript DX | ⭐⭐⭐⭐ (RTK types are excellent, but verbose) |

**Summary**: Redux Toolkit is the gold standard for large-scale, team-based applications. The Redux DevTools Extension provides time-travel debugging, action replay, and state diffing that no other solution matches. The boilerplate cost is justified when the team needs these capabilities.

---

## 5. Summary Comparison Table

| Category | Naive Context | Split Context | Zustand | Redux Toolkit |
|---|---|---|---|---|
| **Bundle overhead** | 0 kB | 0 kB | ~3 kB | ~22 kB |
| **Gzip JS size** | 62.59 kB | 62.64 kB | 62.68 kB | 70.80 kB |
| **Re-render isolation** | ❌ Poor | ✅ Good | ✅ Excellent | ✅ Excellent |
| **Setup boilerplate** | Low | Medium | Very Low | High |
| **Learning curve** | None | None | Very Low | Medium |
| **DevTools** | None | None | Redux DevTools | Redux DevTools ★★★★★ |
| **TypeScript support** | Manual | Manual | Inferred | Auto-generated |
| **Best use case** | Prototypes, theming | Small-medium apps | Any app | Large/enterprise apps |

---

## 6. Decision Guide

Use this flowchart to select the right tool:

```
Is this a prototype or simple feature (e.g., theme toggle, auth state)?
  └── YES → Use Context API (Naive or Split)
  └── NO
       ↓
Is your team < 5 engineers and the app < 20 state-driven views?
  └── YES → Use Zustand (fastest to ship, best DX)
  └── NO
       ↓
Do you need time-travel debugging, action audit logs, or Redux middleware ecosystem?
  └── YES → Use Redux Toolkit
  └── NO → Use Zustand (scales well with the slice pattern)
```

### Concrete Recommendations

| Scenario | Recommended Solution |
|---|---|
| Personal project / MVP | Zustand |
| Small startup, move fast | Zustand |
| Mid-size team, complex domain | Redux Toolkit |
| Enterprise / large team | Redux Toolkit |
| Feature flag / dark mode only | Context API |
| Server-state heavy (API data) | Zustand + TanStack Query |

---

## 7. Docker Deployment

The Redux Toolkit version is containerized as the production deliverable.

```bash
# Build and run with Docker Compose
docker-compose up --build -d

# Check health
docker-compose ps

# Access the app
open http://localhost:8080

# Tear down
docker-compose down
```

### Architecture
- **Stage 1 (Build)**: `node:20-alpine` — installs deps, runs `vite build`
- **Stage 2 (Serve)**: `nginx:alpine` — serves the static `dist/` directory
- **Health check**: `wget --spider http://localhost/` every 30s
- **Port**: `8080:80` (host:container)

---

## 8. Profiling Notes

### How to View Render Counts

Each component renders a `data-testid="render-count"` badge showing how many times it has rendered. To observe cascade behavior:

1. Start any version: `npm run dev` in the respective folder
2. Open the app and add a product to the cart
3. Observe the counter badges:
   - **Naive Context**: All product cards increment simultaneously
   - **Split/Zustand/RTK**: Only the clicked card's counter increments

### React DevTools Profiler

To capture profiler flamegraphs:
1. Install the [React Developer Tools](https://react.dev/learn/react-developer-tools) browser extension
2. Open DevTools → Profiler tab
3. Click **Record**, interact with the app, then **Stop**
4. The flamegraph will show which components rendered and for how long

---

*Generated by automated benchmark — build date: 2026-07-02*

# Dabang Dashboard

A production-quality admin dashboard built with **Vite + React + Styled Components**.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Vite 8 | Build tool & dev server |
| React 19 | UI library |
| React Router DOM v7 | Client-side routing |
| Styled Components v6 | CSS-in-JS styling with theming |
| Recharts v3 | Chart components |

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## Features

### Routing
- `/` redirects to `/dashboard`
- `/dashboard` — full analytics dashboard
- `/users` — users management page with live API data
- Any other route — "Coming Soon" fallback page

### Dashboard Page
- **Today's Sales** — 4 stat cards (Total Sales, Orders, Products Sold, New Customers)
- **Visitor Insights** — Line chart (Loyal / New / Unique customers over 12 months)
- **Total Revenue** — Grouped bar chart (Online vs Offline sales by day of week)
- **Customer Satisfaction** — Area chart (Last Month vs This Month with totals footer)
- **Target vs Reality** — Grouped bar chart with summary legend
- **Top Products** — Table with animated progress bars and color-coded sales badges
- **Sales Mapping by Country** — Lightweight SVG world map with continent highlights
- **Volume vs Service Level** — Grouped bar chart with summary footer

### Users Page
- Live data from `https://jsonplaceholder.typicode.com/users`
- Search by **name** or **email** (case-insensitive)
- Sort **A to Z** / **Z to A**
- Filter by **city** (dropdown populated from API data)
- Loading state and error state with retry button
- Horizontally scrollable on mobile

### Responsive Design
| Breakpoint | Behavior |
|---|---|
| Desktop (>1024px) | Full sidebar, multi-column grid |
| Tablet (≤768px) | Sidebar becomes slide-in drawer (hamburger toggle) |
| Mobile (≤480px) | Single-column stacked layout |

---

## Folder Structure

```
src/
├── assets/
├── components/
│   ├── cards/          StatCard
│   ├── charts/         VisitorInsights, TotalRevenue, CustomerSatisfaction,
│   │                   TargetVsReality, VolumeService, ChartWrapper
│   ├── common/         LoadingSpinner, ErrorMessage
│   ├── dashboard/      TopProducts, WorldMap
│   ├── header/         Header
│   ├── icons/          Individual SVG icon files + barrel index.js
│   ├── sidebar/        Sidebar
│   └── table/          UsersTable (with search/sort/filter controls)
├── constants/          dashboardData.js, sidebarItems.js
├── layouts/            MainLayout
├── pages/
│   ├── Dashboard/
│   ├── Fallback/
│   └── Users/
├── repositories/       usersRepository.js
├── routes/             Lazy-loaded page exports
├── services/           api.js
├── styles/             theme.js, GlobalStyles.js
└── utils/              helpers.js
```

---

## Architecture Decisions

- **Theme-only colors** — Zero hardcoded colors in any component. All colors come from `theme.js` via `ThemeProvider`
- **Code splitting** — All pages use `React.lazy()` wrapped inside `Suspense` for on-demand loading
- **Repository pattern** — `repositories/usersRepository.js` abstracts data fetching; `services/api.js` handles raw HTTP
- **Reusable ChartWrapper** — Consistent card shell (title + padding + shadow) wrapping all chart components
- **Icon barrel** — All SVG icons are individual files under `components/icons/`; swap any icon by editing just that file
- **useMemo optimization** — User filtering/sorting in `UsersTable` is memoized to avoid unnecessary recomputes

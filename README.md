# FakeShop — React API Integration

A responsive product catalog built with React, Vite and the Fake Store API.

## Features
- Fetches products and categories dynamically from Fake Store API.
- React `useState`, `useEffect` and `useMemo`.
- Live product search and category filtering.
- Sort by price or rating.
- Loading, error, retry and empty-results states.
- Reusable components and responsive product cards.
- Add-to-cart counter (front-end demonstration only).

## Installation
```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## API endpoints
- `https://fakestoreapi.com/products`
- `https://fakestoreapi.com/products/categories`

## Build
```bash
npm run build
```

Products are not hardcoded: they are retrieved from the public API at runtime.
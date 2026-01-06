# MessageComponent with React use()

Small Vite + React app that demonstrates the `use()` hook for reading data from a Promise,
with `Suspense` and an `ErrorBoundary`.

## Run locally

1. Install dependencies:
   - `npm install`
2. Start the dev server:
   - `npm run dev`

## Demo

Add your deployment link after publishing:
- Demo: https://example.com

## Structure

- `src/components/MessageComponent.jsx` - component that uses `use()`
- `src/components/ErrorBoundary.jsx` - Promise error handling
- `src/App.jsx` - creates the Promise, passes it down, and wraps in `Suspense`

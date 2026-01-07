# Todo App (Interview Exercise)

Simple Todo app built with React + Vite for the Seryph Solutions interview.

## Features ✅
- Basic use of components (`TodoForm`, `TodoList`) 
- Add, toggle, remove todos (basic user interaction)
- Simple styling with CSS
- Persistence using `localStorage` (optional)

## Getting started 🔧

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Build & Preview

```bash
npm run build
npm run preview
```

## Notes
- This is a simple exercise; the goal is to show basic React component structure and interactions.
- Key files: `src/App.jsx`, `src/components/TodoForm.jsx`, `src/components/TodoList.jsx`.

Good luck and thanks for reviewing! 👍

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

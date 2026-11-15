# React + Vite

## Session authentication

Run the Rails API on port 4000 alongside the Vite development server. Vite proxies
`/session` and `/v1` to Rails. The frontend checks `GET /session` on load, signs in
with `POST /session`, and signs out with `DELETE /session`. Rails stores the
session in the database and sends a signed, HttpOnly cookie; the frontend does
not use browser storage to decide whether someone is authenticated. In
production, serve these API paths behind the same origin as the frontend so
the session cookie is included in requests.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

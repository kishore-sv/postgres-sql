# Express + TypeScript Setup (Clean, Minimal, Production-Ready)

If you’re setting up **Express with TypeScript**, this is the **correct, no-BS way** to do it.
No overengineering. No half-baked configs. Just a clean foundation that works in development and production.

---

## Why Express + TypeScript?

* Express is simple and battle-tested
* TypeScript gives you safety, clarity, and long-term maintainability
* Together, they form a solid backend base for APIs, SaaS, or microservices

If you skip TypeScript in 2026, you’re voluntarily choosing more bugs.

---

## Step 1: Initialize the project

```bash
pnpm init
```

Using **pnpm** is intentional. It’s faster, deterministic, and better than npm for real projects.

---

## Step 2: Install dependencies

### Runtime dependencies

```bash
pnpm add express dotenv cors
```

* `express` → web framework
* `dotenv` → environment variables
* `cors` → cross-origin requests

### Development dependencies

```bash
pnpm add -D typescript tsx ts-node-dev @types/node @types/express
```

Why these matter:

* `typescript` → compiler
* `ts-node-dev` → hot reload for development
* `@types/*` → real TypeScript support (not optional)

---

## Step 3: TypeScript configuration

Create a `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "rootDir": "./src",
    "outDir": "./dist",
    "moduleResolution": "Node",
    "esModuleInterop": true,
    "strict": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"],
  "exclude": ["node_modules"]
}
```

Important notes:

* `strict: true` is non-negotiable
* `dist` is for compiled JavaScript only
* Never run TypeScript directly in production

---

## Step 4: Express server setup

Create `src/index.ts`:

```ts
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

This is intentionally simple:

* Environment variables load first
* Middleware is clearly defined
* Health route confirms the server is alive

---

## Step 5: Scripts configuration

Update `package.json`:

```json
{
  "scripts": {
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  }
}
```

Rules you should not break:

* `dev` runs TypeScript
* `build` compiles to JavaScript
* `start` runs **only compiled JS**

Running TypeScript in production is a rookie mistake.

---

## Step 6: Run the server

```bash
pnpm dev
```

Open your browser and visit:

```
http://localhost:3000/health
```

Expected response:

```json
{ "status": "ok" }
```

---

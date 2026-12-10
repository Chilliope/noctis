# NOCTIS — The Silent Forge

**Per aspera ad astra.** NOCTIS is a private learning workspace built around comprehension, independence, and consistency.

## Stack

- Next.js App Router, React, TypeScript
- Tailwind CSS v4
- Prisma ORM + MySQL
- Zod validation, bcrypt password hashing
- Vitest

## Features

- Username/password authentication with hashed passwords and database-backed sessions
- Overview dashboard and learning statistics
- Create and organize learning packages, modules, and lessons
- Structured lesson explanations and code examples
- Lesson completion with optional reflection
- Learning path and progress tracking
- Personal knowledge base with tags
- Learning journal
- Dark and light themes (preference saved in the browser)

## Requirements

- Node.js 20 or newer
- pnpm
- MySQL 8+

## Local setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Copy the environment template:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Configure `DATABASE_URL` and the owner account values in `.env`. Keep this file private and never commit it.

   ```env
   DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/noctis"
   NOCTIS_OWNER_USERNAME="Chilliope"
   NOCTIS_OWNER_NAME="Erlang"
   NOCTIS_OWNER_PASSWORD="use-a-long-private-password"
   ```

4. Generate Prisma Client and apply migrations:

   ```bash
   pnpm exec prisma generate
   pnpm db:deploy
   ```

   For local schema development, use `pnpm db:migrate` instead.

5. Seed the owner account and starter curriculum:

   ```bash
   pnpm db:seed
   ```

6. Start the development server:

   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Useful commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Generate Prisma Client and build Next.js |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript checks |
| `pnpm test` | Run Vitest |
| `pnpm db:generate` | Generate Prisma Client |
| `pnpm db:migrate` | Create/apply a development migration |
| `pnpm db:deploy` | Apply committed migrations |
| `pnpm db:seed` | Seed owner and starter learning content |
| `pnpm exec prisma studio` | Open Prisma Studio |

## Security notes

- Passwords are hashed with bcrypt (cost factor 12).
- Session cookies are HTTP-only, SameSite=Lax, and Secure in production.
- The database stores a SHA-256 hash of the opaque session token, not the raw token.
- Do not commit `.env`, credentials, or production database URLs.

## Product principles

- **Comprehension over Completion**
- **Independence over Convenience**
- **Consistency over Intensity**

NOCTIS is intentionally personal: a quiet environment to build durable understanding.

# Varlock `.env.local` Override Bug Repro

Minimal reproduction showing that `.env.local` does not override `.env.[env]` files, contrary to the documented behavior.

## Setup

```bash
bun install
```

## Reproduce

```bash
APP_ENV=production npx varlock load
```

**Expected:** `PORT=3000` (from `.env.local`)
**Actual:** `PORT=8081` (from `.env.production`)

## File Structure

- `.env.schema` - Schema with `@envFlag=APP_ENV`
- `.env.production` - Sets `PORT=8081`
- `.env.development` - Sets `PORT=5173`
- `.env.local` - Sets `PORT=3000` (should override, but doesn't)

## Documentation vs Reality

According to [varlock docs](https://varlock.dev/guides/environments/), the loading order (lowest to highest priority) should be:

1. `.env.schema`
2. `.env.[currentEnv]`
3. `.env.local` ← should override
4. `.env.[currentEnv].local`

But `varlock load --format json-full` shows sources in this order:

```json
"sources": [
  { "label": ".env.production" },
  { "label": ".env.local" },
  { "label": ".env.schema" }
]
```

This suggests `.env.production` is applied AFTER `.env.local`, overriding it.

## Workaround

Use `.env.[env].local` files instead of `.env.local`:

```bash
echo "PORT=9999" > .env.development.local
APP_ENV=development npx varlock load
# PORT=9999 ✅
```

## Environment

- varlock: 0.1.4
- bun: 1.3.5
- node: v22.x
- macOS

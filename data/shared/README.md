# Shared Data Guide

This folder contains reusable authoring helpers and shared data fragments.

## Main File

- [`statBoosts.ts`](./statBoosts.ts)

## What Belongs Here

Put data here when it is reused across multiple entries and should not be copied manually each time.

Good examples:

- shared stat boost nodes
- reusable passive nodes
- common helper builders
- shared labels or repeated config

## Current Pattern

`statBoosts.ts` builds reusable `StaticNode` entries for character skill trees.

Characters can then reuse them like this:

```ts
statBoost1: SHARED_NODES.ATK_20
statBoost2: SHARED_NODES.ATK_30
```

## Authoring Advice

- Prefer shared builders over copy-pasting repeated nodes
- Keep IDs stable
- Use translation keys instead of embedding UI strings directly
- Keep shared names generic so they remain reusable across multiple characters

If a node is only used by one character and has custom behavior, keep it in that character file instead of forcing it into `shared/`.

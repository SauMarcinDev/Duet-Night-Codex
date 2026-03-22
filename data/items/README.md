# Items Data Guide

This folder contains item lists grouped by category.

## Common Pattern

Each file exports an array of `Item` entries for one category group.

Examples:

- `character.ts`
- `consumable.ts`
- `currency.ts`
- `material.ts`

## Type Reference

Items use the `Item` type in [`../../types/systems.ts`](../../types/systems.ts).

## Required Fields

Each item should define:

- `id`
- `name`
- `rarity`
- `icon`
- `category`

Optional:

- `description`
- `type`
- `source`
- `effect`

## Category and Type

- `category` is the broad bucket shown in the archive
- `type` is optional and should only be used when it adds useful extra grouping

If `type` would just duplicate `category`, leave it out.

## Source

`source` is an array of entries like:

```ts
source: [
  { text: "sources.entries.access.shop_main", kind: "shop" },
]
```

Use translation keys for reusable source labels whenever possible.

## Effect

`effect` is optional and should only be included when the item has meaningful gameplay behavior to surface in the UI.

## Localization Pairing

Item localization lives in:

```text
data/locales/<locale>/items.json
```

That file contains:

- category labels
- type labels
- item names and descriptions by id

## Recommended Workflow

1. Add the item to the correct category file.
2. Only set `type` when it adds useful extra grouping.
3. Add the matching localized name and description in `items.json`.
4. Run `npm run sync-data`.
5. Check the archive and detail page locally.

# Wedges Data Guide

This folder contains demon wedge groups, usually grouped by family or prefix.

## Common Pattern

Most files export a wedge group created with:

- [`_helpers.ts`](./_helpers.ts)

Typical shape:

```ts
export const SOME_WEDGES = createDemonWedgeGroup([
  { ... },
  { ... },
]);
```

## Type Reference

Wedge data is defined by the wedge-related types in [`../../types/systems.ts`](../../types/systems.ts), especially:

- `DemonWedge`
- `WedgeSuitability`
- `WedgeAttribute`

## Common Fields

Most wedge entries define:

- `id`
- `typeKey`
- `name`
- `rarity`
- `category`
- `icon`
- `maxLevel`
- `suitability`
- `toleranceCost`
- `attributes`
- `source`

Often present:

- `trackType`
- `effect`
- `blueprintSources`
- `released`
- `releaseDate`

## Suitability

`suitability` usually contains:

- `type`
- optional `elements`
- optional `modType`

## Localization Pairing

Wedge localization lives in:

```text
data/locales/<locale>/wedge.json
```

This file also contains:

- wedge family prefixes in `_types`
- wedge names by numeric id
- wedge descriptions

## Recommended Workflow

1. Copy an existing wedge group with a similar structure.
2. Keep related entries together in the same group file.
3. Reuse existing `typeKey` and localization conventions when possible.
4. Add or update the matching entries in `wedge.json`.
5. Run `npm run sync-data`.
6. Check archive filters and the wedge detail page locally.

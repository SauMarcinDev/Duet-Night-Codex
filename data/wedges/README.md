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

## Scale Definitions

Wedge numeric scaling is authored through the helper types in [`_helpers.ts`](./_helpers.ts).

Valid patterns are:

### 1. Full explicit values

Use this when every level is irregular:

```ts
values: [15, 30, 45, 60, 75, 100]
```

### 2. Override array

Use this when you want the helper object form, but the values are still fully explicit:

```ts
values: {
  levelOverride: [15, 30, 45, 60, 75, 100],
}
```

If `levelOverride` is present, you do not need `base` or `incremental`.

### 3. Base + optional incremental

Use this for regular scaling:

```ts
values: {
  base: 5,
  incremental: 5,
}
```

If there is no `levelOverride`, `base` is required.

`incremental` is optional and defaults to `0`, which is useful for flat values:

```ts
values: {
  base: 15,
}
```

## Tolerance Cost and Derived Attributes

`toleranceCost` uses the same scale definition rules as attributes and effect params.

You can also derive attributes directly from resolved tolerance cost:

```ts
toleranceDerivedAttributes: [
  {
    label: "attributes.ToleranceCap",
    multiplier: 10,
  },
]
```

This is useful when an attribute is always computed from tolerance instead of authored separately.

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
3. Pick one scale style per field: explicit array, `levelOverride`, or `base` + optional `incremental`.
4. Reuse existing `typeKey` and localization conventions when possible.
5. Add or update the matching entries in `wedge.json`.
6. Run `npm run sync-data`.
7. Check archive filters and the wedge detail page locally.

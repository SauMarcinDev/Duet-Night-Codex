# Geniemons Data Guide

This folder contains both active and inactive geniemons.

## File Naming

- Use `lower_snake_case` file names, for example `bixi.ts`
- Keep exported constants in `SCREAMING_SNAKE_CASE`, for example `BIXI_GENIEMON`

## Type Reference

See [`../../types/systems.ts`](../../types/systems.ts):

- `Geniemon`
- `ActiveGeniemon`
- `InactiveGeniemon`

## Shared Base Fields

All geniemons should define:

- `id`
- `name`
- `rarity`
- `element`
- `location`
- `flavorText`
- `variants`
- `category`

Optional:

- `internalName`
- `defaultVariantId`
- `released`
- `releaseDate`

## Active Geniemons

Active geniemons require:

- `category: "Active"`
- `activeSkill`
- `passiveSkill`

Often useful:

- `activeSkillIcon`

## Inactive Geniemons

Inactive geniemons require:

- `category: "Inactive"`
- `traits`

Most inactive geniemons should use the shared trait pool:

```ts
import { INACTIVE_GENIEMON_TRAITS } from "@/data/geniemons/_traits";

traits: INACTIVE_GENIEMON_TRAITS,
```

This keeps every inactive geniemon aligned with the central trait catalog.

## Inactive Traits

Inactive trait definitions live in:

```text
data/geniemons/_traits.ts
```

The trait system is now id-based instead of slug-based.

Each trait entry defines:

- `id`: canonical trait key used everywhere
- `name`: human fallback only, usually keep as `"name"`
- `description`: human fallback only, usually keep as `"description"`
- `iconKey`: which trait icon family to use
- `availableRarities`: which selector tiers can show this trait
- `valueKind`: how the inserted value should be formatted
- `values`: per-rarity values keyed by `5`, `4`, and `3`

Example:

```ts
// Fierce
{
  id: 1010,
  name: "name",
  description: "description",
  iconKey: "Trait_Base",
  availableRarities: [5, 4, 3],
  valueKind: "percent",
  values: {
    5: 24,
    4: 16,
    3: 8,
  },
},
```

Notes:

- The English comment above each entry is there only to make the catalog easy to scan.
- `availableRarities` is still required even if `values` exists, because some traits are toggle-like and have no numeric value.
- `valueKind: "percent"` automatically renders the inserted value with a trailing `%`.
- For non-percent units such as meters or seconds, put the unit in the localized description text itself.
- Trait descriptions use `{0}` as the placeholder token. Do not use `#1`.

## Trait Localization

Inactive trait localization lives inside each locale file at:

```text
data/locales/<locale>/pets.json
```

Under the top-level `inactiveTraits` object, use the trait id as the key:

```json
"inactiveTraits": {
  "1010": {
    "name": "Fierce",
    "description": "ATK +{0}"
  }
}
```

If a trait has rarity-specific wording, use:

```json
"inactiveTraits": {
  "1010": {
    "name": "Fierce",
    "descriptions": {
      "5": "ATK +{0}",
      "4": "ATK +{0}",
      "3": "ATK +{0}"
    }
  }
}
```

The UI resolves trait text in this order:

1. `inactiveTraits.<id>.descriptions.<rarity>`
2. `inactiveTraits.<id>.description`
3. fallback to the raw `name` / `description` fields in `_traits.ts`

## Adding a New Trait

1. Add a new entry to [`_traits.ts`](./_traits.ts) with a unique numeric `id`.
2. Add a short English comment above it so the catalog stays readable.
3. Set `iconKey` to one of `Trait_Base`, `Trait_Battle`, `Trait_Speed`, or `Trait_World`.
4. Set `availableRarities` explicitly, even if the trait has no numeric values.
5. If the trait scales by rarity, fill `values` as an object keyed by `5`, `4`, and `3`.
6. If the trait inserts a numeric value into the description, use `{0}` in localization text.
7. Add `inactiveTraits.<id>.name` and `inactiveTraits.<id>.description` to every `data/locales/<locale>/pets.json`.
8. Run type-checking and verify the inactive geniemon detail page.

Minimal template:

```ts
// New Trait
{
  id: 1999,
  name: "name",
  description: "description",
  iconKey: "Trait_World",
  availableRarities: [5, 4, 3],
  valueKind: "flat",
  values: {
    5: 3,
    4: 2,
    3: 1,
  },
},
```

## Variants

Every geniemons entry should include at least one variant.

Minimal variant example:

```ts
variants: [
  {
    id: "default",
    icon: "T_Head_Pet_Bixi",
  },
]
```

Optional variant fields:

- `localeId`
- `label`
- `accentColor`
- `description`

## Localization Pairing

Geniemon localization lives in:

```text
data/locales/<locale>/pets.json
```

Typical keys are grouped by numeric id, for example:

- `<id>.name`
- `<id>.description`
- `<id>.skill`
- `<id>.passive`

## Recommended Workflow

1. Copy a nearby active or inactive geniemons file.
2. Fill the base identity fields.
3. Add at least one variant.
4. If the entry is inactive, make sure its trait setup matches the shared trait catalog.
5. Add matching locale entries in `pets.json`.
6. Run `npm run sync-data`.
7. Check archive + detail page locally.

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
4. Add matching locale entries in `pets.json`.
5. Run `npm run sync-data`.
6. Check archive + detail page locally.

# Weapons Data Guide

This folder contains standard weapons and consonance weapons.

## File Naming

Common patterns:

- Standard weapon: `weapontype_name.ts`
- Consonance weapon: `characterinternalname_wp.ts`

Examples:

- `bow_chixing.ts`
- `baonu_wp.ts`

Recommended convention:

- file names: `lower_snake_case`
- exported constants: `SCREAMING_SNAKE_CASE`

## Type Reference

Weapons use the types in [`../../types/systems.ts`](../../types/systems.ts):

- `Weapon`
- `MeleeWeapon`
- `RangedWeapon`
- `ConsonanceWeapon`

## Required Base Fields

All weapons should define:

- `id`
- `name`
- `icon`
- `image`
- `type`
- `attackType`
- `skill`
- `stats`

Usually also present:

- `category`
- `element`

Optional:

- `internalName`
- `multipliers`
- `weaponKind`
- `ownerCharacterId`
- `ownerInternalName`
- `scalesWithCharacterLevel`
- `released`
- `releaseDate`

## Category-Specific Stats

### Melee

Melee weapons use:

- `category: "Melee"`
- base stats
- optional `atkRange`

### Ranged

Ranged weapons use:

- `category: "Ranged"`
- base stats
- `multishot`
- optional `magCapacity`
- optional `maxAmmo`
- optional `ammoConversion`

## Weapon Kind

If omitted, the project treats the weapon as standard.

Use:

```ts
weaponKind: "Consonance"
```

for character-bound consonance weapons.

## Consonance Weapons

Consonance weapons should also define:

- `ownerCharacterId`
- `ownerInternalName`
- `scalesWithCharacterLevel: true`

The current project usually keeps their `skill.description` empty and `multipliers` empty if the Armoury data does not expose them.

## Localization Pairing

Weapon localization lives in:

```text
data/locales/<locale>/weapons.json
```

Common keys:

- `weapon.<id>.name`
- `weapon.<id>.description`
- `weapon.<id>.skill.description`

The app already resolves special shorthand like `name: "name"` to `weapon.<id>.name`.

## Recommended Workflow

1. Copy a nearby weapon of the same category.
2. Fill base identity fields.
3. Fill stats for melee or ranged shape.
4. Add locale entries in `weapons.json`.
5. If it is a consonance weapon, link it to its character.
6. Run `npm run sync-data`.
7. Check archive + weapon detail locally.

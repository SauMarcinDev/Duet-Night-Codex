# Characters Data Guide

This folder contains the full gameplay and profile data for playable characters.

## File Naming

- File name: `lower_snake_case`, for example `aote.ts`
- Export name: upper-case internal name, for example `AOTE`

Characters currently use simple lowercase names because most internal names are a single word, but the folder should still follow the same `lower_snake_case` rule as the rest of `data/`.

## Type Reference

Characters use the [`Character`](../../types/characters.ts) type.

## Required Top-Level Fields

Every character entry should define:

- `id`
- `internalName`
- `name`
- `element`
- `images`
- `roles`
- `bestPlayStyle`
- `preferredMelee`
- `preferredRanged`
- `baseStats`
- `advancedStats`
- `characterSkillTree`
- `introns`
- `profileStats`
- `recommendedAttr`

Optional top-level fields:

- `consonanceWeapon`
- `released`
- `releaseDate`

## Images

The `images` object is required and should normally include:

- `icon`
- `head`
- `splash`
- `miniSplash`
- `piece`
- `walnut`
- `miniNormal`

Use the same asset naming pattern already established by existing entries whenever possible.

## Skill Tree Structure

Each character has three lines:

- `combatLine`
- `ultimateLine`
- `passiveLine`

Each line mixes:

- one `LevelableNode`
- and shared or custom `StaticNode` entries

Typical pattern:

```ts
characterSkillTree: {
  combatLine: {
    combatSkill: someLevelableNode,
    statBoost1: SHARED_NODES.ATK_20,
    statBoost2: SHARED_NODES.ATK_30,
  },
  ...
}
```

## Reusing Shared Stat Boosts

Prefer shared nodes from:

- [`../shared/statBoosts.ts`](../shared/statBoosts.ts)

Create a custom static node only when the effect is truly character-specific.

## Skill Node Notes

### `LevelableNode`

Use for:

- combat skill
- ultimate skill
- passive skill that levels from 1 to 10 or 12

Common required fields:

- `id`
- `category`
- `icon`
- `name`
- `description`
- `attributes`

Often useful:

- `video`
- `skillFlags`
- `descriptionSections`
- `levelCosts`

### `StaticNode`

Use for:

- stat boosts
- extra passives
- combat partner buffs

Common required fields:

- `id`
- `category`
- `icon`
- `name`
- `description`

Optional depending on the node:

- `attributes`
- `teamCondition`
- `levelCosts`

## Preferred Weapons

`preferredMelee` and `preferredRanged` accept:

- a single weapon type
- an array of weapon types
- `"All"`

Examples:

```ts
preferredMelee: "Sword"
preferredRanged: "Bow"
```

```ts
preferredMelee: ["Sword", "Katana"]
preferredRanged: "All"
```

## Profile Data

`profileStats` should include:

- `gender`
- `birthplace`
- `birthday` in `MM-DD`
- `allegiance`
- `traits`

## Localization Pairing

Character localization usually lives in:

```text
data/locales/<locale>/characters/<id>.json
```

Common character-side translation keys:

- `name`
- `skills.<skillId>.name`
- `skills.<skillId>.description`
- `introns.iLvl1`
- `introns.iLvl2`

See [`../locales/README.md`](../locales/README.md) for the localization workflow.

## Recommended Workflow

1. Copy a nearby character with a similar structure.
2. Replace top-level identity fields.
3. Define or adapt the three skill lines.
4. Reuse shared stat boosts where possible.
5. Add the matching locale entries.
6. Run `npm run sync-data`.
7. Check the character page and archive entry locally.

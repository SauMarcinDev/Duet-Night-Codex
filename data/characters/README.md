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
- `skins`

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

## Optional Skins

Characters can define optional visual-only skins through `skins`.

- Skins only affect `head` and `splash`
- Other gameplay data and image fields stay unchanged
- The archive and detail pages can switch between `base` and available skins

Typical shape:

```ts
skins: [
  { id: "01" },
  { id: "02", name: "skins.02.name", description: "skins.02.description" },
]
```

Asset naming uses the base character image names plus the skin suffix:

- `T_Head_<InternalName>01`
- `T_Bust_<InternalName>01`

If a character has no custom localized skin name or description yet, the skin can still be added with only its `id`.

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

## Attribute Authoring

For simple values, keep using the normal fields:

- `label`
- `values` or `value`
- `isPercentage`
- `suffix`
- `extraValues` or `extraValue`

Example:

```ts
{
  label: SKILL_ATTR.Duration,
  values: 12,
  suffix: "Second",
  scalingWith: ["skillDuration"],
}
```

### When to Use `formula`

Use `formula` when the display is a real expression instead of a plain value with a suffix.

Typical cases:

- `1418% x 3 + 4255%`
- `12m x 6m`
- `2.5% ATK + 35`
- `24% Max HP`

Supported parts:

- `F.scaled({ base, incremental }, { ...options })`
  - level-scaled numeric term
- `F.value(35, { ...options })`
  - static numeric term
- `F.add(35)` or `F.add({ base, incremental }, { ...options })`
  - semantic math operator (`+`) with optional inline operand
- `F.multiply(3)` or `F.multiply(F.ref(FORMULA_STAT.MeleeTriggerProb))`
  - semantic math operator (`x`) with optional inline operand
- `F.text("skills.1801.term_Passive")`
  - literal text or a translation key for non-numeric terms
- `F.ref(FORMULA_STAT.ATK)`
  - explicit formula operand reference such as `ATK`, `DEF`, `Max HP`, etc.

Supported value/scaled options:

- `isPercentage`
- `suffix`
- `basedOn`
- `showBasedOn`

`basedOn` can be used in two ways:

- directly inside `F.value(...)` or `F.scaled(...)` for semantic scaling
- through `showBasedOn: true` when the game UI actually displays the stat label
- as a separate reference term with `F.ref(...)` when the stat itself is an operand in the expression

Operator rule:

- raw numbers inside `F.add(...)` / `F.multiply(...)` are treated as fixed constants and do **not** scale with advanced stat boosts
- wrapped operands like `F.value(...)`, `F.scaled(...)`, or `F.ref(...)` are treated as real formula terms and follow their normal behavior

Important:

- A `formula` should be self-contained.
- Do not split formula numbers across top-level `values` / `extraValues`.
- If you use `formula`, put each numeric term inline in the formula itself.

Example:

```ts
import { FORMULA as F, FORMULA_STAT, SKILL_ATTR } from "@/types";

{
  label: SKILL_ATTR.Heal,
  formula: [
    F.scaled(
      { base: 2.5, incremental: 0.5 },
      { isPercentage: true, basedOn: FORMULA_STAT.ATK, showBasedOn: true }
    ),
    F.add(35),
  ],
  scalingWith: ["skillIntensity"],
}
```

Shorthand example:

```ts
{
  label: "skills.3201.Skill01Dot",
  formula: [
    F.scaled(
      { base: 24, incremental: 4 },
      { isPercentage: true, basedOn: FORMULA_STAT.MaxHp, showBasedOn: true }
    ),
  ],
  scalingWith: ["skillIntensity"],
}
```

Another example:

```ts
{
  label: "skills.4102.Skill02_Dmg02",
  formula: [
    F.scaled({ base: 473, incremental: 105 }, { isPercentage: true, basedOn: FORMULA_STAT.ATK }),
    F.multiply(3),
    F.add({ base: 1420, incremental: 315 }, { isPercentage: true, basedOn: FORMULA_STAT.ATK }),
  ],
  scalingWith: ["skillIntensity"],
}
```

Scaled operator operand example:

```ts
{
  label: "skills.4102.Skill02_Range01",
  formula: [
    F.value(12, { suffix: "Meter" }),
    F.multiply(F.value(6, { suffix: "Meter" })),
  ],
  scalingWith: ["skillRange"],
}
```

### Recommendation

- Use `suffix` for simple units like `Meter`, `Second`, or one straightforward stat label.
- Use `formula` for compound expressions, multipliers, or stat-based formulas.
- Prefer `basedOn` instead of hardcoding strings like `ATK +`, `DEF +`, or `Max HP +`.
- Prefer `showBasedOn: true` only when the game actually prints the stat name.
- Prefer `operator` over text like `" x "` or `" + "` whenever the term is mathematical.
- Prefer the `FORMULA as F` helpers over writing `kind:` objects by hand.
- For simple stat-based terms, prefer `basedOn` inside `F.value(...)` / `F.scaled(...)`.
- For more explicit expressions, use `F.ref(...)` as a separate operand term.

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
- `skins.<skinId>.name`
- `skins.<skinId>.description`
- `skills.<skillId>.name`
- `skills.<skillId>.description`
- `introns.iLvl1`
- `introns.iLvl2`
- Character data now maps introns by numeric level keys: `introns: { 1: {...}, 2: {...} }`

See [`../locales/README.md`](../locales/README.md) for the localization workflow.

## Recommended Workflow

1. Copy a nearby character with a similar structure.
2. Replace top-level identity fields.
3. Define or adapt the three skill lines.
4. Reuse shared stat boosts where possible.
5. Add the matching locale entries.
6. Run `npm run sync-data`.
7. Check the character page and archive entry locally.

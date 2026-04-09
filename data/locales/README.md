# Localization System

This project uses a modular localization structure designed to keep shared game terms separate from per-entity copy.

## Directory Structure

```text
data/locales/
  en/
    characters/
      3101.json
      9999.json
    shared/
      attributes.json
      common.json
      skills.json
      sources.json
    items.json
    pets.json
    timeline.json
    ui.json
    weapons.json
    wedge.json
  cn/
  de/
  es/
  fr/
  jp/
  kr/
  tc/
```

## What Goes Where

### `shared/common.json`

Reusable text blocks that do not belong to a single character, weapon, or item.

### `shared/attributes.json`

Use this for canonical raw attribute keys such as:

- `Attr_ATK_Name`
- `ATTR_DESC_ATK_Fire`
- `Attr_SkillIntensity_Name`

This is the right place for base game attributes that have a stable name and sometimes a shared description.

### `shared/skills.json`

This file has two jobs:

- shared skill entries by id, such as `100009`
- generic skill attribute labels under `attributes`

Partner or team-buff skills that are reused across characters should also live here, for example:

- `150003`
- `320291`

That `attributes` block is where labels coming from raw `Skill_DESC_*` / `SKILL_DESC_*` keys belong, for example:

- `AtkUp`
- `AtkDown`
- `DefDown`
- `Meter`
- `Second`

These are not always canonical `Attr_*` attributes in the raw data, so keeping them here makes auditing easier.

### `characters/<id>.json`

Character-specific localized content such as:

- character name
- skill names and descriptions
- introns
- profile text

### Top-level locale files

Common top-level files currently include:

- `ui.json` for interface text
- `weapons.json` for weapon names and descriptions
- `items.json` for item names and descriptions
- `pets.json` for geniemons
- `wedge.json` for wedge names and descriptions
- `timeline.json` for timeline event copy

## Using Translation Keys in Data Files

In character data files such as [`data/characters/dafu.ts`](../characters/dafu.ts), prefer translation keys instead of embedding stable UI copy directly.

Examples:

- Character name: `"name"`
- Skill name: `"skills.540101.name"`
- Intron: `"introns.iLvl1"`
- Shared generic skill attribute: `"attributes.AtkDown"`

The same idea applies to other entity types:

- weapons usually resolve through `weapon.<id>.*`
- items usually resolve through `items.<id>.*` or the item-specific file structure already used in the locale files
- geniemons usually resolve through `pets.*`

## Runtime Merge Behavior

`lib/i18n.ts` loads and merges several dictionaries together. For character pages, the main layers are:

1. `shared/common.json`
2. `shared/attributes.json`
3. `shared/skills.json`
4. `characters/<id>.json`
5. `ui.json`

For convenience in the app, `shared/skills.json.attributes` is merged into the same runtime `attributes.*` namespace as `shared/attributes.json`.

That means both of these can work at runtime:

- `attributes.SkillIntensity` from `shared/attributes.json`
- `attributes.AtkDown` from `shared/skills.json.attributes`

This keeps the source files separated by raw origin without forcing different lookup patterns in UI code.

## Contribution Advice

- Prefer shared files when a label is reused across multiple entries.
- Prefer `shared/skills.json` for partner or team-buff skills detected from raw `PhantomPassive` / `OnlyPhantom` entries.
- Prefer per-entity files when the text is tied to a specific character, weapon, or item.
- Do not move `Skill_DESC_*` labels into `attributes.json` just because they look similar to attributes.
- If a label comes from raw `Skill_DESC_*` and is generic, add it to `shared/skills.json -> attributes`.
- Keep keys stable once they are used in data files or UI components.

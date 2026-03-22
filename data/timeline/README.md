# Timeline Data Guide

This folder contains the data that powers the timeline page.

## Main Files

- `patches.ts`
- `banners.ts`
- `events.ts`
- `progression.ts`
- `other.ts`

Supporting files:

- `index.ts`
- `localeKey.ts`
- `progressionPresets.ts`
- `utils.ts`

## Type Reference

Timeline entries use the timeline-related types in `types/timeline`.

## Common Event Shape

Most timeline entries define:

- `id`
- `category`
- `title`
- optional `subtitle`
- optional `description`
- `startDate`
- optional `endDate`
- optional `color`
- optional `href`

## Date Format

Timeline dates are stored in:

```text
DD-MM-YYYY
```

Keep that format consistent unless the timeline parser is changed.

## Categories

Current timeline groups include:

- `Patches`
- `Banners`
- `Events`
- `Progression`
- `Other`

## Localization Pairing

Timeline UI labels live in:

```text
data/locales/<locale>/timeline.json
data/locales/<locale>/ui.json
```

Use localized strings when the event title or subtitle is user-facing and should differ by locale.

## Recommended Workflow

1. Add the event to the correct category file.
2. Keep `id` unique and stable.
3. Verify the date window carefully.
4. Add localization if the text should vary by language.
5. Check the timeline page locally on both desktop and mobile.

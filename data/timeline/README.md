# Timeline Data Guide

This folder contains the source data that powers the timeline page and related home notices.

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

Timeline entries use [`types/timeline.ts`](../../types/timeline.ts).

The main shape is `TimelineEvent`.

## Common Event Shape

Timeline entries currently use:

- `id`
- `category`
- `title`
- optional `titleSuffix`
- optional `subtitle`
- optional `subtitleSuffix`
- optional `subtitleSuffixColor`
- optional `description`
- `startDate`
- `endDate`
- optional `color`
- optional `image`
- optional `imageDetail`
- optional `link`
- optional `localeKey`

Notes:

- `endDate` is required by the current type, even for short windows.
- The optional external/internal URL field is `link`, not `href`.

## Date Format

The parser in `utils.ts` currently supports:

- `DD-MM-YYYY`
- `DD-MM-YYYY HH:mm`

Some helper builders also reason around server-reset windows, so keep date formatting consistent unless you are intentionally extending the parser.

## Categories

Current timeline groups include:

- `Patches`
- `Banners`
- `Events`
- `Progression`
- `Other`

These categories are also used by the rendered lane layout, so keep the category names aligned with the type.

## Localization Pairing

Timeline copy usually lives in:

```text
data/locales/<locale>/timeline.json
data/locales/<locale>/ui.json
```

Use localized strings when the event title, subtitle, or description is user-facing and should differ by locale.

`localeKey` can be useful when a generated or recurring entry should reuse a stable localization key instead of hardcoding visible text in the source file.

## Recommended Workflow

1. Add the event to the correct category file.
2. Keep `id` unique and stable.
3. Verify `startDate` and `endDate` carefully.
4. Add localization if the copy should vary by language.
5. Check the timeline page locally on both desktop and mobile.
6. Check related home surfaces if the same event should appear in notices or countdown areas.

# Contributing

Thanks for helping with Duet Night Codex.

This project is community-built, data-heavy, and designed to stay approachable for future contributors. The goal of this guide is to keep contributions consistent and easy to review.

## Before You Start

- Read the main [README](./README.md).
- Read the [Code of Conduct](./CODE_OF_CONDUCT.md).
- If you are editing game data, start with [data/README.md](./data/README.md) and then the folder-specific guide.
- If you are editing localized text, read [data/locales/README.md](./data/locales/README.md).
- If you are reviewing the repository for the first time, consider starting with `npm ci --ignore-scripts` before a normal install.

## What Contributions Are Helpful

Good contribution types include:

- data corrections
- missing entries
- localization improvements
- UI polish and accessibility fixes
- bug fixes
- documentation improvements
- maintainability refactors that preserve behavior

## Ground Rules

- Keep changes focused. Small, clear pull requests are much easier to review.
- Do not edit `data/index.ts` manually.
- Prefer stable translation keys for user-facing text instead of hardcoded strings.
- Reuse nearby helpers and feature modules before adding new monolithic files.
- Avoid unrelated refactors in the same pull request unless they are necessary for the main change.

## Contribution License

By opening a pull request or otherwise submitting code, documentation, or data to this repository, you agree that your contribution may be distributed:

- under the current project license
- under future license versions published for this project by the maintainer, as long as those future terms are the same or more permissive for recipients

Contributions are not accepted on the basis of future relicensing to more restrictive terms.

## Data Contributions

If you add or remove files in `data/characters`, `data/weapons`, `data/geniemons`, `data/items`, or `data/wedges`, run:

```bash
npm run sync-data
```

Then verify:

```bash
npx tsc --noEmit --pretty false
npx eslint app components lib types data --ext .ts,.tsx
```

Please also check the affected page locally when possible.

## Code Contributions

For UI or logic changes:

1. Keep behavior-preserving cleanup separate from feature changes when possible.
2. Prefer domain-local helpers and subcomponents over dumping more logic into a large entry file.
3. Add comments only when they explain intent or a non-obvious constraint.
4. Avoid keeping dead compatibility wrappers unless they are still actively used.

## Style Expectations

- TypeScript is the source of truth for data models and runtime assumptions.
- Keep naming predictable and match the surrounding folder conventions.
- Prefer readable code over clever code.
- If a component grows too large because it mixes multiple responsibilities, split it by responsibility rather than by arbitrary size.

## Checks Before Opening a PR

Recommended minimum checks:

```bash
npm run security:check
npx tsc --noEmit --pretty false
npx eslint app components lib types data --ext .ts,.tsx
```

If you changed data structure or file layout:

```bash
npm run sync-data
```

## Pull Request Tips

When opening a PR, include:

- what changed
- why it changed
- what areas you tested
- screenshots for UI changes when relevant

If your change is data-only, mention the source or reasoning for the correction when possible.

## Questions and Uncertainty

If you are unsure about a field, translation key, or file location, prefer opening a draft PR or issue with context instead of guessing silently. That is much easier to review than a large correction later.

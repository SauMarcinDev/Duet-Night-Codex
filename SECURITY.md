# Security Policy

## Safe First Install

If you only want to inspect the repository before trusting it locally, start with:

```bash
npm ci --ignore-scripts
```

This blocks package lifecycle scripts during the initial install.

If you later decide to run the app locally, reinstall normally only after you have reviewed the repository and the lockfile:

```bash
npm ci
```

## What This Repository Checks Automatically

This repository includes an automated safety check that runs in CI and can also be run locally:

```bash
npm run security:check
```

The check currently fails on:

- bidirectional control characters
- zero-width and hidden Unicode characters
- obvious dynamic execution patterns such as `eval()`, `new Function()`, `child_process`, `exec()`, and `spawn()`

These checks are intentionally conservative. If a future change truly needs one of these patterns, it should be discussed in the pull request and reviewed carefully.

## Reporting Suspicious Changes

If you notice suspicious code, obfuscated text, hidden Unicode characters, unexpected package changes, or anything that looks unsafe:

- do not run the code with install scripts enabled
- open a private report if possible, or an issue if the concern is already public
- include the file path, commit, pull request link, or screenshot when relevant

## Scope

This repository currently has no intentional `preinstall`, `install`, or `postinstall` scripts in its own `package.json`.

That does not guarantee safety from transitive dependencies, which is why the safe-first-install approach above is recommended for new contributors and reviewers.

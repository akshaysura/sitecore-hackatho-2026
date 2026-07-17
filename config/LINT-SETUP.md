# Lint Setup

This folder holds the lint and format configuration that enforces the
mechanically checkable parts of the coding standards. The standards documents
state the intent. This tooling makes the checkable subset hold on every
commit, including commits a developer writes by hand. That is the
constitution's "a rule that matters gets a gate" point.

## What is here

- eslint.config.mjs   ESLint flat config (ESLint 9+). Enforces the frontend
  standards a linter can check, plus the constitution's dash rule.
- .prettierrc.json   Prettier config. Formatting is enforced, not done by hand.

## What it enforces

From docs/CODING-STANDARDS-FRONTEND.md:

- No React namespace for types (standard 11).
- type over interface for props and models (standard 2).
- PascalCase component filenames (standard 1).
- No dead code, unused imports and vars (standard 5).
- Next.js Link for internal navigation, not raw anchor (standard 15).
- External links carry rel="noopener noreferrer" (standard 15).
- No array index as React key (standard 17).
- Hooks rules (standard 14).
- Tailwind: shorthand utilities like size-6, no conflicting or unregistered
  classes (standard 4, 19).
- Accessibility checks (standard 3, 22).

From docs/CONSTITUTION.md:

- No em dashes or en dashes, in code, strings, template literals, or JSX text.

## What it does NOT enforce

A linter cannot judge everything. These stay in code review, listed at the
bottom of eslint.config.mjs too: semantic HTML choice, honest APIs, CSS-driven
layout vs JSX branching, CVA discipline, the single Typography component,
semantic surface tokens, layout primitives, gap vs margin, and component
decomposition. The checklist in the standards file covers these.

## Install

In the project root, install the dependencies:

    npm i -D eslint typescript-eslint eslint-plugin-react \
      eslint-plugin-react-hooks eslint-plugin-jsx-a11y \
      eslint-plugin-better-tailwindcss eslint-plugin-check-file \
      @next/eslint-plugin-next eslint-config-prettier \
      prettier prettier-plugin-tailwindcss

Copy the configs from this folder to the project root:

    cp config/eslint.config.mjs ./eslint.config.mjs
    cp config/.prettierrc.json ./.prettierrc.json

Open eslint.config.mjs and set the better-tailwindcss entryPoint to the
project's global stylesheet, for example src/app/globals.css.

Add scripts to package.json:

    "scripts": {
      "lint": "eslint .",
      "lint:fix": "eslint . --fix",
      "format": "prettier --write .",
      "format:check": "prettier --check ."
    }

## Make it a gate

A config that only runs when someone remembers it is not a gate. Wire it into
both a pre-commit hook and CI.

Pre-commit hook with husky and lint-staged:

    npm i -D husky lint-staged
    npx husky init

Put this in package.json:

    "lint-staged": {
      "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
      "*.{js,jsx,json,css,md}": ["prettier --write"]
    }

Set the hook at .husky/pre-commit to run:

    npx lint-staged

In CI, run on every pull request:

    npm run lint
    npm run format:check

A commit that fails lint, or a PR that fails CI, does not land. That is the
gate. The standards document tells Claude and the developer the intent. This
tooling makes the checkable part hold whether or not anyone read the document.

## Version note

ESLint flat config and the plugin names here are current as of early 2026.
Plugin APIs move. If install or lint fails, check each plugin's current README
for the flat-config setup, since the export shape can change between versions.

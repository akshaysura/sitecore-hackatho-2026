// eslint.config.mjs
//
// ESLint flat config (ESLint 9+) that enforces the mechanically checkable
// parts of docs/CODING-STANDARDS-FRONTEND.md, the constitution's dash rule,
// and the design system's adherence rules.
//
// Adapted from config/eslint.config.mjs for this repository. Two deviations
// from the base config, both forced and documented in PROGRESS.md and
// LEARNINGS.md:
//
//  1. The Tailwind pieces (eslint-plugin-better-tailwindcss) are removed. This
//     project forbids Tailwind and styles with the design system's token CSS,
//     so those rules would fail on every design-system class and point at a
//     stylesheet that does not exist. See CLAUDE.md, "What applies from the
//     front-end standard."
//
//  2. The design system's adherence config (.oxlintrc.json) is enforced by
//     ESLint, not oxlint. Every substantive check in that file (raw hex, raw
//     px, font-family, per-component prop rules) is a `no-restricted-syntax`
//     selector. oxlint does not implement `no-restricted-syntax` and, per its
//     own docs, has no plans to, so it cannot run the config despite the file
//     name. ESLint does implement it. The rules are imported from that file so
//     the design system stays the single source of truth, and their severity
//     is raised from warn to error here, because a warning is not a gate.

import { createRequire } from "node:module";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import nextPlugin from "@next/eslint-plugin-next";
import checkFile from "eslint-plugin-check-file";
import prettier from "eslint-config-prettier";

const require = createRequire(import.meta.url);

// The design system's shipped adherence config. Read here so a future design
// system update flows through instead of diverging from a hand transcription.
const adherence = require("./.oxlintrc.json");

// The adherence selectors, minus the leading severity, so they can be folded
// into a single no-restricted-syntax rule alongside the dash selectors.
const adherenceSyntax = adherence.rules["no-restricted-syntax"].slice(1);

// The two adherence selectors that flag raw hex and raw px. The recovered
// design-system components use both by design; they are the design system's
// internals, not consumer code, so these two are dropped for
// components/design-system. The prop-shape and font-family selectors still
// apply there.
const isRawValueSelector = (s) =>
  s.selector.includes("#[0-9a-fA-F]") || s.selector.includes("\\d+px");
const adherenceSyntaxInternals = adherenceSyntax.filter(
  (s) => !isRawValueSelector(s),
);

// The shipped import guard forces consumers through the design system's
// index.js. Its patterns name the pre-recovery paths (components/core/** and
// so on), which no longer match now that the code lives under
// components/design-system/. Rewrite them for the real nested location. This
// is an app-layer adjustment; the shipped .oxlintrc.json is left untouched.
const importGuardMessage =
  adherence.rules["no-restricted-imports"][1].patterns[0].message;
const rewrittenImportGuard = [
  "error",
  {
    patterns: [
      {
        group: [
          "**/components/design-system/brand/**",
          "**/components/design-system/core/**",
          "**/components/design-system/forms/**",
        ],
        message: importGuardMessage,
      },
    ],
  },
];

// Constitution dash rule. Held as a const so it can apply everywhere and also
// be folded into the adherence block; ESLint replaces rather than merges a
// rule when it appears in two matching config objects, so the adherence block
// must carry these forward or scoping it would silently drop them.
const dashSelectors = [
  {
    selector: "Literal[value=/[\\u2013\\u2014]/]",
    message:
      "No em dashes or en dashes. Use a hyphen, comma, or rewrite. See CONSTITUTION.md.",
  },
  {
    selector: "TemplateElement[value.raw=/[\\u2013\\u2014]/]",
    message:
      "No em dashes or en dashes. Use a hyphen, comma, or rewrite. See CONSTITUTION.md.",
  },
  {
    selector: "JSXText[value=/[\\u2013\\u2014]/]",
    message:
      "No em dashes or en dashes in JSX text. Use a hyphen, comma, or rewrite. See CONSTITUTION.md.",
  },
];

export default tseslint.config(
  {
    // Files the linter ignores entirely. `design/` is the vendored design
    // system (transpiled bundle and staging artifacts, not our source). The
    // other entries are repo tooling and reference material, not app code.
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "dist/**",
      "build/**",
      "design/**",
      "config/**",
      "internal-scripts/**",
      ".claude/**",
      "ai-history/**",
    ],
  },

  // Base TypeScript rules, type-aware.
  ...tseslint.configs.recommendedTypeChecked,

  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
    plugins: {
      react,
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
      "@next/next": nextPlugin,
      "check-file": checkFile,
    },
    settings: {
      react: { version: "detect" },
    },
    rules: {
      // --- Constitution: no em dashes or en dashes, anywhere ---
      "no-restricted-syntax": ["error", ...dashSelectors],

      // --- Standard 11: explicit React type imports, no React namespace ---
      "no-restricted-globals": [
        "error",
        {
          name: "React",
          message:
            "Do not use the React namespace for types. Import explicitly, e.g. import { type ReactNode } from 'react'. See standard 11.",
        },
      ],
      "@typescript-eslint/no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "react",
              importNames: ["default"],
              message:
                "Do not default-import or namespace-import React for types. Use named type imports, e.g. import { type ReactNode } from 'react'. See standard 11.",
            },
          ],
        },
      ],

      // --- Standard 2: prefer type over interface for props and models ---
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],

      // --- Standard 11: type-only imports written as type imports ---
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],

      // --- Standard 1, file naming: PascalCase component files ---
      "check-file/filename-naming-convention": [
        "error",
        { "**/*.tsx": "PASCAL_CASE" },
        { ignoreMiddleExtensions: true },
      ],

      // --- Standard 5: no dead code ---
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "no-console": ["warn", { allow: ["warn", "error"] }],

      // --- Standard 15: framework routing and external link security ---
      "@next/next/no-html-link-for-pages": "error",
      "react/jsx-no-target-blank": ["error", { enforceDynamicLinks: "always" }],

      // --- Standard 14: hooks rules, supports Server Component discipline ---
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // --- Standard 17: stable keys, not array index ---
      "react/no-array-index-key": "error",

      // --- Standard 1 and 14: index-based styling and JSX hygiene ---
      "react/jsx-key": "error",
      "react/self-closing-comp": "error",

      // --- Standard 3 and 22: accessibility, supports semantic HTML intent ---
      ...jsxA11y.configs.recommended.rules,
    },
  },

  // Design-system adherence, on the app's own source only. Raw hex, raw px,
  // font-family, per-component prop shapes, and the import guard that forces
  // design-system imports through index.js. The syntax selectors come from the
  // shipped config and are re-joined with the dash selectors so scoping this
  // block does not drop the dash rule for these files.
  {
    files: [
      "app/**/*.{ts,tsx}",
      "components/**/*.{ts,tsx}",
      "lib/**/*.{ts,tsx}",
      "models/**/*.{ts,tsx}",
    ],
    rules: {
      "no-restricted-syntax": ["error", ...dashSelectors, ...adherenceSyntax],
      "no-restricted-imports": rewrittenImportGuard,
    },
  },

  // Next.js App Router reserved files must be lowercase (page.tsx, layout.tsx,
  // and so on). That is a framework requirement, so exempt exactly those names
  // from the PascalCase filename rule. Real component files, which live in
  // components/, are still enforced.
  {
    files: [
      "app/**/{page,layout,loading,error,global-error,not-found,template,default,forbidden,unauthorized,route,sitemap,robots,manifest,icon,apple-icon,opengraph-image,twitter-image}.{ts,tsx}",
    ],
    rules: {
      "check-file/filename-naming-convention": "off",
    },
  },

  // JS config files (next.config.mjs, this file, hook scripts) are not part of
  // the TypeScript program, so turn off type-aware rules for them.
  {
    files: ["**/*.{js,mjs,cjs}"],
    ...tseslint.configs.disableTypeChecked,
  },

  // Recovered design-system components. Real source, not vendored, but they are
  // the design system's internals: they use raw hex and raw px by design. Apply
  // the dash rule and the adherence prop-shape rules, drop the raw-hex and
  // raw-px selectors, and do not apply the import guard, since internals may
  // reach into sibling files. JSX lives in .js here, so enable JSX parsing and
  // keep type-aware linting off.
  {
    files: ["components/design-system/**/*.js"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        project: false,
        projectService: false,
      },
      sourceType: "module",
    },
    rules: {
      ...tseslint.configs.disableTypeChecked.rules,
      "no-restricted-syntax": [
        "error",
        ...dashSelectors,
        ...adherenceSyntaxInternals,
      ],
      // The recovered source uses short-circuit statements like
      // `onChange && onChange(next)`. Allow them rather than rewrite the
      // internals.
      "@typescript-eslint/no-unused-expressions": [
        "error",
        { allowShortCircuit: true },
      ],
    },
  },

  // Prettier last: turns off rules that would fight the formatter.
  prettier,
);

// --------------------------------------------------------------------------
// NOT enforced by this config. These need human review, keep them in the
// checklist and in code review:
//
// - Semantic HTML choice (standard 3). The linter flexes some a11y cases but
//   cannot decide section vs div vs article for you.
// - Honest APIs, every prop has a visible effect (standard 10).
// - CSS-driven layout vs JSX branching (standard 2).
// - CVA used only when it adds value, no empty-string variants (standard 4).
// - Single Typography component, no ad-hoc text classes (standard 8).
// - Semantic surface tokens, no isDark conditionals (standard 5, 15).
// - Layout primitives, no repeated layout classes (standard 7).
// - Gap vs margin stacking (standard 6).
// - Component decomposition (standard 12).
//
// A rule that matters but cannot be linted still gets a gate: code review.
// --------------------------------------------------------------------------

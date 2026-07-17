// eslint.config.mjs
//
// ESLint flat config (ESLint 9+) that enforces the mechanically checkable
// parts of docs/CODING-STANDARDS-FRONTEND.md and the constitution's dash rule.
//
// This is a starting config. It is copied into a front-end project and
// adjusted there. It does not replace the standards document. It enforces the
// subset of rules a linter can actually check. Rules that need human judgement
// (semantic HTML choice, honest APIs, component decomposition) are listed at
// the bottom of this file and stay in code review.
//
// Install (see config/LINT-SETUP.md for the full list):
//   npm i -D eslint typescript-eslint eslint-plugin-react
//     eslint-plugin-react-hooks eslint-plugin-jsx-a11y
//     eslint-plugin-better-tailwindcss eslint-plugin-check-file
//     @next/eslint-plugin-next eslint-config-prettier

import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import nextPlugin from "@next/eslint-plugin-next";
import checkFile from "eslint-plugin-check-file";
import betterTailwind from "eslint-plugin-better-tailwindcss";
import prettier from "eslint-config-prettier";

export default tseslint.config(
  {
    // Files the linter ignores entirely.
    ignores: ["node_modules/**", ".next/**", "dist/**", "build/**"],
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
      "better-tailwindcss": betterTailwind,
    },
    settings: {
      react: { version: "detect" },
      "better-tailwindcss": {
        // Point this at the project's global stylesheet for Tailwind v4.
        entryPoint: "src/app/globals.css",
      },
    },
    rules: {
      // --- Constitution: no em dashes or en dashes, anywhere ---
      // Catches them in code and in comments. The message names the rule.
      "no-restricted-syntax": [
        "error",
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
      ],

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
      // tsx files are components, so their filename must be PascalCase.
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
      // Flags raw <a> for internal navigation; use next/link instead.
      "@next/next/no-html-link-for-pages": "error",
      // Flags target="_blank" without rel="noopener noreferrer".
      "react/jsx-no-target-blank": [
        "error",
        { enforceDynamicLinks: "always" },
      ],

      // --- Standard 14: hooks rules, supports Server Component discipline ---
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // --- Standard 17: stable keys, not array index ---
      "react/no-array-index-key": "error",

      // --- Standard 1 and 14: index-based styling and JSX hygiene ---
      "react/jsx-key": "error",
      "react/self-closing-comp": "error",

      // --- Standard 4, 19: Tailwind canonical utilities and no arbitrary ---
      // Flags h-6 w-6 where size-6 exists, verbose utilities, and arbitrary
      // values where a standard utility exists. Also catches unregistered or
      // misspelled classes.
      "better-tailwindcss/no-unregistered-classes": "error",
      "better-tailwindcss/no-conflicting-classes": "error",
      "better-tailwindcss/enforce-shorthand-classes": "error",
      "better-tailwindcss/no-duplicate-classes": "error",

      // --- Standard 3 and 22: accessibility, supports semantic HTML intent ---
      ...jsxA11y.configs.recommended.rules,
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

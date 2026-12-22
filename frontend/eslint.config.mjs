import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import comments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import llmCore from "eslint-plugin-llm-core";

// llm-core types its configs with typescript-eslint's FlatConfig, which
// ESLint 10's defineConfig types reject. The objects are valid at runtime.
const llmCoreRecommended = /** @type {import("eslint").Linter.Config[]} */ (
  /** @type {unknown} */ (llmCore.configs.recommended)
);

export default defineConfig([
  ...nextVitals,
  ...nextTs,

  // Block bypassing rules with inline comments.
  comments.recommended,

  // Rules with error messages written so an agent can fix its own code.
  // Its size limits default to 250 lines per file, 50 per function,
  // complexity 10 and nesting depth 3, so core ESLint's copies stay off.
  ...llmCoreRecommended,

  // Typed linting, needed by the floating and misused promise rules.
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    rules: {
      "@eslint-community/eslint-comments/no-unlimited-disable": "error",
      "@eslint-community/eslint-comments/no-unused-disable": "error",
      "@eslint-community/eslint-comments/require-description": "error",

      "no-console": ["error", { allow: ["warn", "error"] }],
      // In UI code this mostly flags pixel sizes; see the lib/ block below.
      "llm-core/no-magic-numbers": "off",

      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/consistent-type-assertions": [
        "error",
        { assertionStyle: "never" },
      ],
      // The typed rule catches more than llm-core's syntax-only version.
      "@typescript-eslint/no-floating-promises": "error",
      "llm-core/no-floating-promise": "off",
      "@typescript-eslint/no-misused-promises": [
        "error",
        // Allows async Server Actions in JSX onClick and action props.
        { checksVoidReturn: { attributes: false } },
      ],
    },
  },

  // Business logic is where an unnamed number hides a rule. An error, not a
  // warning, because agents skip past warnings.
  {
    files: ["lib/**/*.{js,ts}"],
    ignores: ["**/*.test.ts"],
    rules: {
      "llm-core/no-magic-numbers": [
        "error",
        {
          ignore: [-1, 0, 1, 2, 100],
          ignoreArrayIndexes: true,
          ignoreDefaultValues: true,
        },
      ],
    },
  },

  // Next.js picks these files by name, so their exports can't match it.
  // Pages and layouts hold markup, which runs long.
  {
    files: [
      "app/**/{page,layout,loading,error,not-found,template,default,route}.{ts,tsx}",
    ],
    rules: {
      "llm-core/filename-match-export": "off",
      "llm-core/max-function-length": ["error", { max: 120 }],
    },
  },

  // Tool config files have fixed names, and their numbers are settings.
  {
    files: ["*.config.{js,mjs,cjs,ts,mts}", "playwright.*.config.ts"],
    rules: {
      "llm-core/filename-match-export": "off",
      "llm-core/no-magic-numbers": "off",
    },
  },

  // components/ui holds shadcn components, copied in by `npm run ui:add`.
  globalIgnores([
    ".next/**",
    ".next-playwright/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
    "components/ui/**",
  ]),
]);

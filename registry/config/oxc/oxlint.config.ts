// import { fileURLToPath } from "node:url"
import solidV2 from "eslint-plugin-solid/configs/v2"
import { defineConfig } from "oxlint"

export default defineConfig({
  plugins: ["typescript", "unicorn", "oxc", "import", "jsx-a11y"],
  // Absolute so oxlint.typography.config.ts can extend this config.
  jsPlugins: [
    "eslint-plugin-solid",
    // fileURLToPath(new URL("./lint/gc-plugin.ts", import.meta.url)),
  ],
  categories: {
    correctness: "error",
  },
  ignorePatterns: [
    "**/*.gen.*",
    "**/*.d.ts",
    "dist",
    // Git worktrees carry their own copy of this config, which loads the plugins twice.
    ".claude/**",
    // solid-ui components
    "**/src/lib/ui/**",
  ],
  settings: {
    ...solidV2.settings,
    // Solid labels use `for`, not React's `htmlFor`.
    "jsx-a11y": { attributes: { for: ["htmlFor", "for"] } },
  },
  rules: {
    ...solidV2.rules,
    // Unused variables stay a suggestion: removing one can drop a side effect.
    // Passing options drops oxlint's built-in `^_` ignore patterns, so they're restated.
    "no-unused-vars": [
      "error",
      {
        fix: { imports: "safe-fix", variables: "suggestion" },
        varsIgnorePattern: "^_",
        argsIgnorePattern: "^_",
        caughtErrorsIgnorePattern: "^_",
        destructuredArrayIgnorePattern: "^_",
      },
    ],
    "typescript/no-explicit-any": "error",
    "typescript/no-empty-object-type": [
      "error",
      { allowInterfaces: "with-single-extends" },
    ],
    "typescript/no-unsafe-function-type": "error",
    "typescript/no-wrapper-object-types": "error",
    "no-restricted-imports": [
      "error",
      {
        paths: [
          {
            name: "~/lib/routing/search",
            message:
              "Removed: type search with defineFileRoute({ search }) and build links with `paths`.",
          },
        ],
      },
    ],
    // Checkbox labels nest their text two spans deep.
    "jsx-a11y/label-has-associated-control": ["error", { depth: 3 }],
    // // Off until each area moves to the type system; `pnpm lint:typography` lists what's left.
    // "gc/no-raw-typography": "error",
  },
  // overrides: [
  //   {
  //     // Client styleguides use client brand type, and the typography components define the styles.
  //     files: ["src/routes/**/styleguide/**", "src/components/typography/**"],
  //     rules: { "gc/no-raw-typography": "off" },
  //   },
  // ],
})

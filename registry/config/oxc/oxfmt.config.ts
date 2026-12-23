import { defineConfig } from "oxfmt"

export default defineConfig({
  useTabs: false,
  tabWidth: 2,
  endOfLine: "lf",
  printWidth: 88,
  singleQuote: false,
  jsxSingleQuote: false,
  semi: false,
  trailingComma: "all",
  arrowParens: "always",
  bracketSpacing: true,
  bracketSameLine: false,
  sortPackageJson: false,
  // An existing blank line starts a new chunk that is sorted on its own.
  sortImports: {
    newlinesBetween: false,
    partitionByNewline: true,
    customGroups: [
      { groupName: "protocol", elementNamePattern: ["virtual:*", "virtual:**/*"] },
    ],
    groups: [
      "protocol",
      "builtin",
      "external",
      ["internal", "subpath", "style"],
      ["parent", "sibling", "index"],
      "unknown",
    ],
  },
  // Tracked files that are generated or not hand-authored; .gitignore is honored already.
  ignorePatterns: [
    "**/*.d.ts",
    "**/*.svg",
    "**/.output/**",
    "**/.vinxi/**",
    "**/.wrangler/**",
    "**/build/**",
    "**/dist/**",
    "**/coverage/**",
    "**/test-results/**",
    "**/playwright-report/**",
    "**/blob-report/**",
    // Git worktrees carry their own copy of this config, which loads the plugins twice.
    ".claude/**",
    // solid-ui components
    "**/src/lib/ui/**",
  ],
})

/** @type {import('@commitlint/types').UserConfig} */
const config = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat", // New feature
        "fix", // Bug fix
        "docs", // Documentation only
        "style", // Code style (formatting, semicolons, etc.)
        "refactor", // Code refactoring (no feature/fix)
        "perf", // Performance improvement
        "test", // Adding or updating tests
        "build", // Build system or external dependencies
        "ci", // CI/CD configuration
        "chore", // Maintenance tasks
        "revert", // Reverting a previous commit
      ],
    ],
    "subject-case": [2, "never", ["sentence-case", "start-case", "pascal-case", "upper-case"]],
    "subject-empty": [2, "never"],
    "subject-max-length": [2, "always", 100],
    "type-case": [2, "always", "lower-case"],
    "type-empty": [2, "never"],
    "body-max-line-length": [1, "always", 200],
    "header-max-length": [2, "always", 120],
  },
};

export default config;

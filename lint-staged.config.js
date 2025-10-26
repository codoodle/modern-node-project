export default {
  "*.{js,ts}": (stagedFiles) => [
    `prettier --write ${stagedFiles.join(" ")}`,
    `eslint --fix ${stagedFiles.join(" ")}`,
    `vitest related --run ${stagedFiles.join(" ")}`,
  ],
  "*.{json,md,yaml,yml}": "prettier --write",
};

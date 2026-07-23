import eslint from "@eslint/js";

export default [
    eslint.configs.recommended,
    {
        ignores: ["dist/**", "src/generated/**", "node_modules/**", "tests/**"],
    },
];

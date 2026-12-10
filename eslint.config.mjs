import js from "@eslint/js";

export default [
  {
    ignores: ["libs/**", "node_modules/**"]
  },
  js.configs.recommended,
  {
    languageOptions: {
      globals: {
        console: "readonly"
      }
    },
    rules: {
      "no-unused-vars": "error",
      "semi": ["error", "always"]
    }
  }
];

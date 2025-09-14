import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import pluginNext from "@next/eslint-plugin-next";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import pluginEslintPrettier from "eslint-plugin-prettier/recommended";

export default defineConfig([
  globalIgnores([
    "**/dist/**",
    "**/node_modules/**",
    "**/build/**",
    "**/.next/**",
    "**/.claude/**",
    "**/CLAUDE.md",
    "**/next-env.d.ts",
  ]),
  {
    settings: {
      react: {
        version: "detect",
      },
    },
    languageOptions: {
      ...pluginReact.configs.flat.recommended.languageOptions,
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        React: "readonly",
        ...globals.serviceworker,
        ...globals.browser,
      },
    },
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: {
      react: pluginReact,
      "@typescript-eslint": tseslint.plugin,
      "@next/next": pluginNext,
    },
    extends: [...tseslint.configs.recommendedTypeChecked],
    rules: {
      ...pluginReact.configs.flat.recommended.rules,
      ...pluginReact.configs.flat["jsx-runtime"].rules,
      ...pluginNext.configs.recommended.rules,
      "@typescript-eslint/unbound-method": "off",
    },
  },
  pluginEslintPrettier,
]);

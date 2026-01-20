import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tseslint from "typescript-eslint";
import importPlugin from "eslint-plugin-import";
import prettierPlugin from "eslint-plugin-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...tseslint.configs.recommendedTypeChecked,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ["*.js", "*.mjs"],
    ...tseslint.configs.disableTypeChecked,
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: {
      import: importPlugin,
      prettier: prettierPlugin,
    },
    settings: {
      react: { version: "detect" },
      "import/resolver": {
        typescript: { project: "./tsconfig.json" },
        node: { extensions: [".js", ".jsx", ".ts", ".tsx"] },
      },
      "import/core-modules": ["swr"],
    },
    rules: {
      "prettier/prettier": ["error", { endOfLine: "auto" }],
      "react/jsx-props-no-spreading": "off",
      "no-console": ["error", { allow: ["warn", "error"] }],
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "error",
      "@typescript-eslint/no-var-requires": "off",
      "no-confusing-arrow": "off",
      camelcase: "off",
      "import/extensions": "off",
      "import/no-unresolved": "off",
      "no-duplicate-imports": "error",
      "import/order": ["error", { groups: ["external", "builtin", "internal", "sibling", "parent", "index"] }],
      "space-before-function-paren": "off",
      "@typescript-eslint/no-use-before-define": ["error"],
      "@typescript-eslint/explicit-function-return-type": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "react/jsx-filename-extension": ["error", { extensions: [".js", ".jsx", ".ts", ".tsx"] }],
      "import/no-extraneous-dependencies": ["error", { devDependencies: true }],
      "react/prop-types": "off",
      "react/require-default-props": "off",
      "react/button-has-type": "error",
      eqeqeq: "error",
      "no-else-return": "error",
      "newline-before-return": "error",
      "arrow-body-style": "error",
    },
  },
]);

export default eslintConfig;

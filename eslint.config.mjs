import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import prettier from "eslint-config-prettier";
import importX from "eslint-plugin-import-x";
import noNull from "eslint-plugin-no-null";
import globals from "globals";
import tseslint from "typescript-eslint";

const rules = {
  "@typescript-eslint/adjacent-overload-signatures": "error",
  "@typescript-eslint/array-type": [
    "error",
    {
      default: "array",
    },
  ],
  "@typescript-eslint/no-restricted-types": [
    "error",
    {
      types: {
        Object: {
          message: "Avoid using the `Object` type. Did you mean `object`?",
        },
        Function: {
          message:
            "Avoid using the `Function` type. Prefer a specific function type, like `() => void`.",
        },
        Boolean: {
          message: "Avoid using the `Boolean` type. Did you mean `boolean`?",
        },
        Number: {
          message: "Avoid using the `Number` type. Did you mean `number`?",
        },
        String: {
          message: "Avoid using the `String` type. Did you mean `string`?",
        },
        Symbol: {
          message: "Avoid using the `Symbol` type. Did you mean `symbol`?",
        },
      },
    },
  ],
  "@typescript-eslint/consistent-type-assertions": "error",
  "@typescript-eslint/consistent-type-definitions": "off",
  "@typescript-eslint/dot-notation": "error",
  "@typescript-eslint/explicit-member-accessibility": [
    "off",
    {
      accessibility: "explicit",
    },
  ],
  "@typescript-eslint/explicit-module-boundary-types": "off",
  "@stylistic/member-delimiter-style": [
    "error",
    {
      multiline: {
        delimiter: "semi",
        requireLast: true,
      },
      singleline: {
        delimiter: "semi",
        requireLast: false,
      },
    },
  ],
  "@typescript-eslint/member-ordering": "error",
  "@typescript-eslint/naming-convention": "off",
  "@typescript-eslint/no-empty-function": "off",
  "@typescript-eslint/no-empty-interface": "off",
  "@typescript-eslint/no-explicit-any": "off",
  "@typescript-eslint/no-floating-promises": "off",
  "@typescript-eslint/no-inferrable-types": [
    "error",
    {
      ignoreParameters: true,
      ignoreProperties: true,
    },
  ],
  "@typescript-eslint/no-misused-new": "error",
  "@typescript-eslint/no-misused-promises": "off",
  "@typescript-eslint/no-namespace": "off",
  "@typescript-eslint/no-non-null-assertion": "off",
  "@typescript-eslint/no-require-imports": "off",
  "@typescript-eslint/no-this-alias": "error",
  "@typescript-eslint/no-unsafe-assignment": "off",
  "@typescript-eslint/no-unsafe-member-access": "off",
  "@typescript-eslint/no-unsafe-call": "off",
  "@typescript-eslint/no-unsafe-return": "off",
  "@typescript-eslint/no-unused-expressions": "error",
  "@typescript-eslint/no-unused-vars": "off",
  "@typescript-eslint/no-use-before-define": "off",
  "@typescript-eslint/prefer-for-of": "error",
  "@typescript-eslint/prefer-function-type": "error",
  "@typescript-eslint/prefer-regexp-exec": "off",
  "@typescript-eslint/prefer-namespace-keyword": "error",
  "@stylistic/quotes": ["error", "single"],
  "@typescript-eslint/restrict-template-expressions": [
    "error",
    {
      allowNumber: true,
      allowBoolean: true,
      allowAny: true,
      allowNullish: false,
    },
  ],
  "@stylistic/semi": ["error"],
  "@typescript-eslint/triple-slash-reference": [
    "error",
    {
      path: "always",
      types: "prefer-import",
      lib: "always",
    },
  ],
  "@stylistic/type-annotation-spacing": "error",
  "@typescript-eslint/unified-signatures": "error",
  "arrow-body-style": "off",
  "arrow-parens": ["off", "always"],
  "brace-style": ["error", "stroustrup"],
  "comma-dangle": [
    "error",
    {
      objects: "always-multiline",
      arrays: "always-multiline",
      functions: "always-multiline",
      imports: "always-multiline",
    },
  ],
  complexity: "off",
  "constructor-super": "error",
  curly: "error",
  "eol-last": "error",
  eqeqeq: ["error", "smart"],
  "guard-for-in": "error",
  "id-denylist": [
    "error",
    "any",
    "Number",
    "number",
    "String",
    "string",
    "Boolean",
    "boolean",
    "Undefined",
    "undefined",
  ],
  "id-match": "error",
  "import-x/no-default-export": "off",
  "import-x/no-unassigned-import": "off",
  "import-x/order": ["error", { alphabetize: { order: "asc", caseInsensitive: true } }],
  "max-classes-per-file": ["error", 5],
  "max-lines": ["error", 700],
  "new-parens": "error",
  "no-bitwise": "error",
  "no-caller": "error",
  "no-cond-assign": "error",
  "no-console": "off",
  "no-debugger": "error",
  "no-empty": "off",
  "no-eval": "error",
  "no-fallthrough": "off",
  "no-invalid-this": "off",
  "no-multiple-empty-lines": "error",
  "no-new-wrappers": "error",
  "no-null/no-null": "off",
  "no-restricted-imports": ["error", "rxjs"],
  "no-shadow": [
    "error",
    {
      hoist: "all",
    },
  ],
  "no-throw-literal": "error",
  "no-trailing-spaces": "error",
  "no-undef-init": "error",
  "no-underscore-dangle": ["error", { allowAfterThis: true }],
  "no-unsafe-finally": "error",
  "no-unused-labels": "error",
  "no-var": "error",
  "object-shorthand": "off",
  "one-var": ["off", "never"],
  "padding-line-between-statements": [
    "off",
    {
      blankLine: "always",
      prev: "*",
      next: "return",
    },
  ],
  "prefer-const": "error",
  "prefer-arrow-callback": "error",
  "prefer-template": "error",
  "quote-props": ["error", "consistent-as-needed"],
  radix: "error",
  "sort-imports": ["error", { ignoreDeclarationSort: true, ignoreCase: true }],
  "space-before-function-paren": [
    "error",
    {
      anonymous: "never",
      asyncArrow: "always",
      named: "never",
    },
  ],
  "spaced-comment": [
    "warn",
    "always",
    {
      markers: ["/"],
    },
  ],
  "use-isnan": "error",
  "valid-typeof": "off",
};

const tsRules = Object.fromEntries(Object.entries(rules).filter(([name]) => name.startsWith("@typescript-eslint/")));
const commonRules = Object.fromEntries(Object.entries(rules).filter(([name]) => !name.startsWith("@typescript-eslint/")));

export default tseslint.config(
  { ignores: ["**/out", "**/node_modules"] },
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        __PATH_PREFIX__: true,
      },
    },
  },
  js.configs.recommended,
  {
    files: ["**/*.ts", "**/*.tsx"],
    extends: [...tseslint.configs.recommendedTypeChecked],
    rules: tsRules,
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
        sourceType: "module",
      },
    },
  },
  {
    files: ["**/*.js", "**/*.mjs", "**/*.cjs"],
    extends: [tseslint.configs.disableTypeChecked],
  },
  prettier,
  {
    plugins: {
      "@typescript-eslint": tseslint.plugin,
      "no-null": noNull,
      "import-x": importX,
      "@stylistic": stylistic,
    },
    rules: commonRules,
  },
);

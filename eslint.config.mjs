import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import pluginQuery from '@tanstack/eslint-plugin-query';
import { flatConfigs } from 'eslint-plugin-import-x';
import { globalIgnores } from 'eslint/config';
import globals from 'globals';
import { dirname } from 'path';
import { configs } from 'typescript-eslint';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  js.configs.recommended,
  ...configs.strictTypeChecked,
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  ...pluginQuery.configs['flat/recommended'],
  {
    languageOptions: {
      ecmaVersion: 2024,
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      'newline-before-return': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-empty-object-type': 'off',
      'react/prop-types': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/unbound-method': 'off',
    },
  },
  flatConfigs.recommended,
  flatConfigs.typescript,
  {
    rules: {
      'import-x/no-duplicates': ['error'],
      curly: ['error', 'all'],
    },
  },
  globalIgnores(['next-env.d.ts', '.next/**/*', '.firebase/**/*']),
];

export default eslintConfig;

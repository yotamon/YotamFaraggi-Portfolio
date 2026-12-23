import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import nextPlugin from '@next/eslint-plugin-next';
import importPlugin from 'eslint-plugin-import';
import rtlPlugin from './eslint-plugins/rtl-logical-properties.mjs';
import noHoverNonInteractivePlugin from './eslint-plugins/no-hover-non-interactive.mjs';

export default [
  // Global ignores - files/directories that don't need linting
  {
    ignores: [
      // Dependencies
      'node_modules/**',

      // Build outputs
      '.next/**',
      'build_out/**',
      'out/**',
      'dist/**',

      // Test coverage
      'coverage/**',

      // Firebase
      '.firebase/**',
      'functions/**',
      '*.rules',

      // Static assets & content
      'public/**',
      'content/**',

      // Documentation
      'docs/**',

      // IDE & tooling configs
      '.cursor/**',
      '.agent/**',
      '.gemini/**',
      '.github/skills/**',
      '.husky/**',
      '.vscode/**',

      // Generated files
      'next-env.d.ts',
      'pnpm-lock.yaml',
      'package-lock.json',

      // Scripts (utility scripts, not app code)
      'scripts/**',
      'dev-pro.mjs',

      // Custom ESLint plugins
      'eslint-plugins/**',

      // Config files
      '*.config.js',
      '*.config.mjs',
      '*.config.ts',
      'postcss.config.*',
      'tailwind.config.*',
      'vitest.config.*',

      // Temp & debug files
      '*.log',
      '*.tmp',
      'temp_*',

      // Firebase diagnostics
      '*Diagnostic.js',
      'diagnose-*.js',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
      '@next/next': nextPlugin,
      import: importPlugin,
      rtl: rtlPlugin,
      'no-hover-non-interactive': noHoverNonInteractivePlugin,
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      // Next.js core-web-vitals rules
      ...(nextPlugin.configs.recommended?.rules || {}),
      ...(nextPlugin.configs['core-web-vitals']?.rules || {}),

      // TypeScript rules
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-expressions': 'off',

      // React rules
      'react-hooks/exhaustive-deps': 'warn',
      'react/react-in-jsx-scope': 'off',

      // Next.js rules
      '@next/next/no-img-element': 'off',

      // General rules
      'prefer-const': 'warn',
      'no-console': 'off',
      // RTL logical properties - auto-fixable
      'rtl/enforce-logical-properties': 'warn',

      // No hover states on non-interactive elements
      'no-hover-non-interactive/no-hover-non-interactive': 'warn',
    },
  },
  {
    files: ['**/*.js', '**/*.jsx'],
    ...tseslint.configs.disableTypeChecked,
  },
];

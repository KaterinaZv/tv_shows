import path from 'node:path';

import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// View is any component: a *.tsx file with a PascalCase name (ARCHITECTURE.md, rule 1)
const VIEW_FILES = ['client/src/**/[A-Z]*.tsx'];

const VIEW_SYNTAX = [
  {
    selector: "CallExpression:not([callee.name='usePresenter']):not([callee.property.name='map'])",
    message: 'Во View разрешены только вызов usePresenter() и .map() для списков. Логику перенесите в usePresenter.',
  },
  {
    selector: 'TemplateLiteral',
    message: 'Склейка строк и className — работа presenter. Верните готовое значение из usePresenter.',
  },
  {
    selector: 'NewExpression',
    message: 'Создание объектов во View запрещено. Перенесите в usePresenter.',
  },
  {
    selector: 'ArrowFunctionExpression VariableDeclarator > :matches(ArrowFunctionExpression, FunctionExpression)',
    message: 'Функции внутри View запрещены. Обработчики объявляются в usePresenter.',
  },
];

// Rule 7: a View/presenter module declares only the component/hook; constants, types and helpers live in separate files
const VIEW_EXPORT_NAME = '/^[A-Z][a-z][A-Za-z0-9]*$/';
const PRESENTER_EXPORT_NAME = '/^usePresenter$/';

const moduleSyntax = (allowedName) => [
  {
    selector: `Program > :matches(VariableDeclaration, ExportNamedDeclaration > VariableDeclaration) > VariableDeclarator:not([id.name=${allowedName}])`,
    message: 'Константы и хелперы выносятся в constants.ts / utils.ts (ARCHITECTURE.md, правило 7).',
  },
  {
    selector:
      'Program > :matches(TSTypeAliasDeclaration, TSInterfaceDeclaration, ExportNamedDeclaration > TSTypeAliasDeclaration, ExportNamedDeclaration > TSInterfaceDeclaration)',
    message: 'Типы выносятся в types.ts (ARCHITECTURE.md, правило 7).',
  },
  {
    selector: 'Program > :matches(FunctionDeclaration, ExportNamedDeclaration > FunctionDeclaration)',
    message: 'Хелперы выносятся в utils.ts (ARCHITECTURE.md, правило 7).',
  },
];

// Rule 16: a lib module is used only through its public API (lib/<module>/index.ts)
const LIB_PUBLIC_API = {
  regex: '(^|/)lib/[^/]+/.+',
  message:
    'Модуль lib импортируется только через публичный API: @/lib/<module> (index.ts), без глубоких импортов (ARCHITECTURE.md, правило 16).',
};

// Rule 16: core of a lib module is framework-agnostic so it can move to another app
const LIB_CORE_FORBIDDEN = {
  group: [
    'react',
    'react/*',
    'react-dom',
    'react-dom/*',
    '@tanstack/*',
    'i18next',
    'react-i18next',
    'react-router*',
    'express',
    'express/*',
  ],
  message: 'core модуля lib не зависит от React, React Query, i18n, роутера и Express (ARCHITECTURE.md, правило 16).',
};

const CLIENT_LIB_APP_IMPORTS = {
  // Only other lib modules via their public API; nothing from the app and no API contract
  regex: '^(@/(?!lib/[^/]+$)|@tv-shows/)',
  message:
    'Модуль lib не импортирует приложение (pages, components, tasks, stores, api, i18n, shared) и контракт API — только другие модули lib (ARCHITECTURE.md, правило 16).',
};

const SERVER_LIB_APP_IMPORTS = {
  group: ['**/modules/*', '**/tasks/*', '**/stores/*', '**/middleware/*', '**/dal/*', '**/shared/*', '@tv-shows/*'],
  message:
    'Модуль lib не импортирует приложение (modules, tasks, stores, middleware, dal, shared) и контракт API (ARCHITECTURE.md, правило 16).',
};

// In flat config a rule declared again replaces the previous one, so every block repeats the shared patterns
const restrictImports = (...patterns) => ['error', { patterns }];

// Names exported by a module: `export const a = …`, `export function b() {}`
const getExportedNames = (program) =>
  program.body.flatMap((statement) => {
    if (statement.type !== 'ExportNamedDeclaration' || !statement.declaration) return [];

    const { declaration } = statement;

    if (declaration.type === 'VariableDeclaration') return declaration.declarations.map((item) => item.id.name);
    if (declaration.type === 'FunctionDeclaration' && declaration.id) return [declaration.id.name];

    return [];
  });

const getFileName = (filename) => path.basename(filename).replace(/\.tsx?$/, '');

// Rule 18: folders of src/ whose direct children (a page, a feature, a module, …) are self-contained and move as a whole
const SELF_CONTAINED_FOLDERS = ['pages', 'flows', 'features', 'components', 'modules', 'lib'];
const SRC_FOLDERS = ['client/src', 'server/src'].map((folder) => path.join(import.meta.dirname, folder));

// pages/Login/logic/useLogin.ts → pages/Login, stores/toastsStore.ts → stores, main.tsx → '' (belongs to no folder)
const getOwnerFolder = (relativePath) => {
  const [folder, child, ...rest] = relativePath.split(path.sep);

  if (child === undefined) return '';

  return SELF_CONTAINED_FOLDERS.includes(folder) && rest.length > 0 ? `${folder}/${child}` : folder;
};

// Rules 17 and 18: project-specific checks that standard ESLint rules cannot express
const localPlugin = {
  rules: {
    'absolute-imports': {
      meta: {
        type: 'problem',
        fixable: 'code',
        schema: [],
        messages: {
          relative:
            'К переиспользуемой сущности обращаемся по абсолютному пути: {{expected}}. Относительные пути — только внутри одной папки (ARCHITECTURE.md, правило 18).',
        },
      },
      create: (context) => {
        const srcFolder = SRC_FOLDERS.find((folder) => context.filename.startsWith(folder + path.sep));

        const checkSource = ({ source }) => {
          if (!srcFolder || typeof source?.value !== 'string' || !source.value.startsWith('.')) return;

          const target = path.relative(srcFolder, path.resolve(path.dirname(context.filename), source.value));
          const owner = getOwnerFolder(path.relative(srcFolder, context.filename));

          // The target leaves src/ or stays in the same folder
          if (target.startsWith('..') || getOwnerFolder(target) === owner) return;

          const expected = `@/${target.split(path.sep).join('/')}`;

          context.report({
            node: source,
            messageId: 'relative',
            data: { expected },
            fix: (fixer) => fixer.replaceText(source, `'${expected}'`),
          });
        };

        return {
          ImportDeclaration: checkSource,
          ImportExpression: checkSource,
          ExportNamedDeclaration: checkSource,
          ExportAllDeclaration: checkSource,
        };
      },
    },
    'utils-file-name': {
      meta: {
        type: 'problem',
        schema: [],
        messages: {
          mismatch:
            'Файл утилиты называется так же, как функция, которую он экспортирует: {{name}}.ts → export const {{name}} (ARCHITECTURE.md, правило 17).',
        },
      },
      create: (context) => ({
        'Program:exit': (program) => {
          const name = getFileName(context.filename);

          if (!getExportedNames(program).includes(name))
            context.report({ node: program, messageId: 'mismatch', data: { name } });
        },
      }),
    },
    'utils-folder': {
      meta: {
        type: 'problem',
        schema: [],
        messages: {
          file: 'Утилиты лежат в папке utils/ — одна функция на файл: logic/utils/<fn>.ts (ARCHITECTURE.md, правило 17).',
        },
      },
      create: (context) => ({
        Program: (program) => context.report({ node: program, messageId: 'file' }),
      }),
    },
    'utils-single-export': {
      meta: {
        type: 'suggestion',
        schema: [],
        messages: {
          several:
            'Одна утилита — один файл. Несколько функций в файле — только если они всегда меняются вместе (ARCHITECTURE.md, правило 17).',
        },
      },
      create: (context) => ({
        'Program:exit': (program) => {
          if (getExportedNames(program).length > 1) context.report({ node: program, messageId: 'several' });
        },
      }),
    },
  },
};

export default defineConfig([
  globalIgnores(['**/dist']),
  {
    files: ['**/*.{ts,tsx,js}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        // Type-aware linting is needed to catch `any` leaking from libraries (JSON.parse, response.json())
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      'simple-import-sort': simpleImportSort,
      local: localPlugin,
    },
    rules: {
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      // Unused arguments are allowed when prefixed with `_` (e.g. Express error handlers need all four)
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      // `any` is forbidden: explicit, as a cast, and leaking from untyped values
      '@typescript-eslint/no-explicit-any': ['error', { fixToUnknown: true }],
      '@typescript-eslint/no-unsafe-argument': 'error',
      '@typescript-eslint/no-unsafe-assignment': 'error',
      '@typescript-eslint/no-unsafe-call': 'error',
      '@typescript-eslint/no-unsafe-member-access': 'error',
      '@typescript-eslint/no-unsafe-return': 'error',
    },
  },
  {
    // Config files are plain JS outside the TS project: type-aware rules do not apply
    files: ['**/*.js'],
    extends: [tseslint.configs.disableTypeChecked],
  },
  {
    files: ['client/src/**/*.{ts,tsx}', 'server/src/**/*.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': restrictImports(LIB_PUBLIC_API),
      'local/absolute-imports': 'error',
    },
  },
  {
    files: ['**/*.tsx'],
    extends: [react.configs.flat.recommended, react.configs.flat['jsx-runtime']],
    settings: { react: { version: 'detect' } },
    rules: {
      // Inline arrows and bind in handlers are forbidden: presenter returns a ready handle*
      'react/jsx-no-bind': ['error', { allowArrowFunctions: false, allowFunctions: false, allowBind: false }],
    },
  },
  {
    files: VIEW_FILES,
    rules: {
      // UI texts come from presenter via i18n; only icon symbols are allowed as raw JSX text
      'react/jsx-no-literals': ['error', { allowedStrings: ['←', '→', '✕'] }],
      '@typescript-eslint/no-restricted-imports': restrictImports(
        {
          // Allowed: ./logic/usePresenter, components (PascalCase), *.module.css. Types only via import type
          regex: '^(?!\\./logic/usePresenter$)(?!.*\\.module\\.css$)(?!(?:\\.{1,2}|@)/(?:.*/)?[A-Z][A-Za-z0-9]*$).*$',
          allowTypeImports: true,
          caseSensitive: true,
          message:
            'View может импортировать только ./logic/usePresenter, компоненты, ui-kit, *.module.css и типы (import type). Логика — в usePresenter.',
        },
        LIB_PUBLIC_API,
      ),
      'no-restricted-syntax': ['error', ...VIEW_SYNTAX, ...moduleSyntax(VIEW_EXPORT_NAME)],
    },
  },
  {
    files: ['client/src/**/logic/usePresenter.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': restrictImports(
        {
          group: ['@tanstack/react-query'],
          allowTypeImports: true,
          message:
            'Presenter не вызывает React Query напрямую: оберните запрос в отдельный хук logic/use<Name>.ts (ARCHITECTURE.md, правило 2).',
        },
        {
          group: ['@/lib/*'],
          allowTypeImports: true,
          message:
            'Presenter не обращается к lib напрямую: core вызывают таски, адаптеры-хуки — хуки в logic/ (ARCHITECTURE.md, правило 16).',
        },
      ),
      'no-restricted-syntax': ['error', ...moduleSyntax(PRESENTER_EXPORT_NAME)],
    },
  },
  {
    // Rule 3: all component hooks live in logic/; only universal hooks live in shared/hooks/
    files: ['client/src/**/use*.ts'],
    ignores: ['client/src/**/logic/**', 'client/src/shared/hooks/**', 'client/src/lib/*/adapters/**'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Program',
          message:
            'Хуки компонента лежат в папке logic/, универсальные — в src/shared/hooks/, хуки модуля lib — в его adapters/ (ARCHITECTURE.md, правила 3, 4 и 16).',
        },
      ],
    },
  },
  {
    // Rule 8: tasks are plain functions independent of React, i18n, routing and UI
    files: ['client/src/**/tasks/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-restricted-imports': restrictImports(
        {
          group: [
            'react',
            'react/*',
            'react-dom',
            'react-dom/*',
            '@tanstack/*',
            'i18next',
            'react-i18next',
            '@/i18n/*',
            'react-router*',
            '@/ui-kit/*',
            '@/components/*',
            '@/features/*',
            '@/flows/*',
            '@/pages/*',
            '@/routes/*',
            '*.module.css',
          ],
          message: 'Таски не зависят от React, React Query, i18n, роутера и UI (ARCHITECTURE.md, правило 8).',
        },
        LIB_PUBLIC_API,
      ),
      'no-restricted-syntax': [
        'error',
        {
          selector: 'CallExpression[callee.name=/^use[A-Z]/]',
          message: 'В тасках нет хуков: таска — обычная функция (ARCHITECTURE.md, правило 8).',
        },
        {
          selector: 'JSXElement, JSXFragment',
          message: 'В тасках нет JSX (ARCHITECTURE.md, правило 8).',
        },
      ],
    },
  },
  {
    // Rule 5: base elements are rendered only through ui-kit
    files: ['client/src/**/*.tsx'],
    ignores: ['client/src/ui-kit/**'],
    rules: {
      'react/forbid-elements': [
        'error',
        {
          forbid: [
            { element: 'button', message: 'Используйте Button из ui-kit.' },
            { element: 'input', message: 'Используйте Input из ui-kit.' },
            { element: 'h1', message: 'Используйте Heading из ui-kit.' },
            { element: 'h2', message: 'Используйте Heading из ui-kit.' },
            { element: 'h3', message: 'Используйте Heading из ui-kit.' },
            { element: 'h4', message: 'Используйте Heading из ui-kit.' },
            { element: 'h5', message: 'Используйте Heading из ui-kit.' },
            { element: 'h6', message: 'Используйте Heading из ui-kit.' },
            { element: 'p', message: 'Используйте Text из ui-kit.' },
            { element: 'span', message: 'Используйте Text или Badge из ui-kit.' },
            { element: 'a', message: 'Используйте Link из ui-kit.' },
            { element: 'img', message: 'Используйте Image из ui-kit.' },
            { element: 'dialog', message: 'Используйте Drawer из ui-kit.' },
          ],
        },
      ],
    },
  },
  {
    files: ['server/**/*.ts'],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    // Rule 13: backend tasks know nothing about HTTP — they get plain arguments and return data
    files: ['server/src/**/tasks/**/*.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': restrictImports(
        {
          group: ['express', 'express/*', 'cors', '**/routes', '**/middleware/*'],
          message: 'Таски бэкенда не знают про HTTP: без express, req/res и статусов (ARCHITECTURE.md, правило 13).',
        },
        LIB_PUBLIC_API,
      ),
    },
  },
  {
    // Rule 16: a lib module is self-contained — it does not depend on the app
    files: ['client/src/lib/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-restricted-imports': restrictImports(CLIENT_LIB_APP_IMPORTS),
    },
  },
  {
    files: ['client/src/lib/*/core/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-restricted-imports': restrictImports(CLIENT_LIB_APP_IMPORTS, LIB_CORE_FORBIDDEN),
      'no-restricted-syntax': [
        'error',
        {
          selector: 'CallExpression[callee.name=/^use[A-Z]/]',
          message: 'В core модуля lib нет хуков: хуки — в adapters/ (ARCHITECTURE.md, правило 16).',
        },
        {
          // This block replaces the hooks-location rule for core files, so declaring a hook is forbidden here explicitly
          selector: 'Program > ExportNamedDeclaration > VariableDeclaration > VariableDeclarator[id.name=/^use[A-Z]/]',
          message: 'В core модуля lib не объявляются хуки: хуки — в adapters/ (ARCHITECTURE.md, правило 16).',
        },
        {
          selector: 'JSXElement, JSXFragment',
          message: 'В core модуля lib нет JSX (ARCHITECTURE.md, правило 16).',
        },
      ],
    },
  },
  {
    files: ['server/src/lib/**/*.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': restrictImports(SERVER_LIB_APP_IMPORTS),
    },
  },
  {
    files: ['server/src/lib/*/core/**/*.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': restrictImports(SERVER_LIB_APP_IMPORTS, LIB_CORE_FORBIDDEN),
    },
  },
  {
    // Rule 17: one utility — one file, named after the function
    files: ['client/src/**/utils/**/*.ts', 'server/src/**/utils/**/*.ts'],
    rules: {
      'local/utils-file-name': 'error',
      'local/utils-single-export': 'warn',
    },
  },
  {
    // Rule 17: the old format — one utils.ts file with several helpers — is replaced by a utils/ folder
    files: ['client/src/**/utils.ts', 'server/src/**/utils.ts'],
    rules: {
      'local/utils-folder': 'error',
    },
  },
  prettier,
]);

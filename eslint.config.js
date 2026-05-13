import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': 'warn',
    },
  },
];

# touched on 2026-07-14T16:59:54+00:00

# touched on 2026-07-14T16:59:57+00:00

# touched on 2026-07-14T17:00:02+00:00

# touched on 2026-07-14T17:00:05+00:00

# touched on 2026-07-14T17:00:08+00:00

# touched on 2026-07-14T17:00:09+00:00

# touched on 2026-07-14T17:00:13+00:00

# touched on 2026-07-14T17:00:16+00:00

# touched on 2026-07-14T17:00:21+00:00

# touched on 2026-07-14T17:00:22+00:00

# touched on 2026-07-14T17:00:24+00:00

# touched on 2026-07-14T17:00:27+00:00

# touched on 2026-07-14T17:00:29+00:00

# touched on 2026-07-14T17:00:29+00:00

# touched on 2026-07-14T17:00:39+00:00

import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint'; // חשוב עבור TS

export default tseslint.config(
  { ignores: ['dist'] },
  {
    // מעכשיו הוא בודק גם קבצי ts ו-tsx
    files: ['**/*.{ts,tsx,js,jsx}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended, // חוקי TypeScript
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      // מאפשר להשאיר משתנים שלא בשימוש אם הם מתחילים בקו תחתי (נוח ב-Props)
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      // ביטול דרישות נוקשות מדי שיכולות לעצבן בזמן פיתוח
      '@typescript-eslint/no-explicit-any': 'off', 
    },
  },
);
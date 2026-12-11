// eslint-disable-next-line no-undef
module.exports = {
  env: {
    browser: true,
    es2022: true,
  },
  /*
    `next/core-web-vitals` va primero: trae las reglas de Next y de hooks de React,
    pero baja algunas de jsx-a11y a warning. Los presets de después las dejan como
    estaban (react y jsx-a11y en su severidad recomendada).
  */
  extends: [
    'eslint:recommended',
    'next/core-web-vitals',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:jsx-a11y/recommended',
    'plugin:@typescript-eslint/recommended',
  ],
  settings: {
    react: {
      version: 'detect',
    },
  },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
    project: './tsconfig.eslint.json',
  },
  plugins: ['react', '@typescript-eslint'],
  rules: {
    'no-unused-vars': 'off',
    'react/prop-types': 'off',
    '@typescript-eslint/no-unused-vars': 'warn',
    'no-mixed-spaces-and-tabs': 'error',
    'no-useless-escape': 'off',
    'react/jsx-uses-vars': 'error',
    'no-duplicate-imports': 'error',
    'no-eval': 'error',
    'no-multiple-empty-lines': 'error',
  },
};

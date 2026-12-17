import {defineConfig, globalIgnores} from 'eslint/config'
import github from 'eslint-plugin-github'

const {browser, recommended, typescript} = github.getFlatConfigs()

export default defineConfig([
  globalIgnores(['dist/']),
  {
    files: ['src/**/*.ts', 'test/**/*.js'],
    extends: [browser, recommended],
  },
  {
    files: ['src/**/*.ts'],
    extends: [typescript],
    languageOptions: {ecmaVersion: 2025},
  },
  {
    files: ['test/**/*.js'],
    languageOptions: {ecmaVersion: 2017},
    rules: {
      'github/unescaped-html-literal': 'off',
      'import/named': 'off',
    },
  },
])

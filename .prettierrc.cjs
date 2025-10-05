module.exports = {
  singleQuote: true,
  tabWidth: 2,
  printWidth: 120,
  plugins: ['prettier-plugin-sort-imports', 'prettier-plugin-tailwindcss'],
  importTypeOrder: ['NPMPackages', 'localImports'],
  newlineBetweenTypes: true,
  sortingMethod: 'alphabetical',
  stripNewlines: true,
};

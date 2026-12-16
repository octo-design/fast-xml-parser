const nodePlugin = require('eslint-plugin-node');

module.exports = [
  {
    plugins: {
      node: nodePlugin,
    },
    ignores: ["node_modules/**", "dist/**", "app.external/**"],
    rules: {
      semi: "error",
      "prefer-const": "error",
      'node/no-unpublished-import': 'off'
    }
  }
];
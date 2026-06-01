const nextConfig = require('eslint-config-next')

module.exports = [
  {
    ignores: ['**/.next/**', '**/node_modules/**', '**/jack-s-3-d-creator-portfolio/**'],
  },
  ...nextConfig,
]

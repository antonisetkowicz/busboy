'use strict'

module.exports = require('neostandard')({
  ignores: [...require('neostandard').resolveIgnoresFromGitignore(), 'niebawem/**'],
  ts: true
})

const test = require('node:test')
const assert = require('node:assert')
const sumar = require('./index')

test('La suma de 1 y 2 debe ser 3', () => {
  assert.strictEqual(sumar(1, 2), 3)
})

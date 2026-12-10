import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as operations from './locale.mjs'

const csv = readFileSync(new URL('./cases.csv', import.meta.url), 'utf8')
for (const row of csv.trimEnd().split(/\r?\n/).slice(1)) {
  const [id, operation, input, expected, reason] = row.split(';')
  test(id + ' — ' + reason, () => {
    if (expected === 'ERROR') {
      assert.throws(() => operations[operation](input), RangeError)
    } else {
      assert.equal(operations[operation](input), expected)
    }
  })
}

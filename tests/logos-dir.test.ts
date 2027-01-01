import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

import { logoFilePath, logosDir } from '../src/logos-dir.js'

test('bundled logo directory ships SVGs', () => {
  assert.ok(existsSync(logosDir))
  const svgs = readdirSync(logosDir).filter((f) => f.endsWith('.svg'))
  assert.ok(svgs.length > 1000, `expected thousands of logos, found ${svgs.length}`)
})

test('logoFilePath resolves through aliases', () => {
  const sbi = logoFilePath('SBI')
  assert.equal(sbi && path.basename(sbi), 'SBIN.svg')
  assert.equal(logoFilePath('NOT-A-REAL-TICKER'), null)
})

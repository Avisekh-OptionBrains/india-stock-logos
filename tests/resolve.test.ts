import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  createStockLogoResolver,
  stockLogoApiSymbol,
  stockLogoFallbackLetter,
  stockLogoFallbackInitials,
  stockLogoSymbol,
  stockLogoUrl,
} from '../src/index.js'

test('relative stockLogoUrl', () => {
  assert.equal(stockLogoUrl('RELIANCE'), '/stock-logos/RELIANCE.svg')
})

test('index roots map to logo filenames', () => {
  assert.equal(stockLogoApiSymbol('NIFTY'), 'NIFTY')
  assert.equal(stockLogoApiSymbol('NIFTY50'), 'NIFTY')
  assert.equal(stockLogoApiSymbol('BANKNIFTY'), 'BANKNIFTY')
  assert.equal(stockLogoUrl('SENSEX'), '/stock-logos/SENSEX.svg')
})

test('stockLogoSymbol strips option strike noise', () => {
  assert.equal(stockLogoSymbol('NIFTY 23250 CE'), 'NIFTY')
  assert.equal(stockLogoSymbol('SENSEX74500PE'), 'SENSEX')
  assert.equal(stockLogoSymbol('hero-motoco'), 'HEROMOTOCO')
  assert.equal(stockLogoSymbol('ARE&M'), 'ARE&M')
})

test('equity aliases', () => {
  assert.equal(stockLogoApiSymbol('SBI'), 'SBIN')
  assert.equal(stockLogoUrl('SBI'), '/stock-logos/SBIN.svg')
})

test('renamed listings resolve to the current ticker', () => {
  assert.equal(stockLogoApiSymbol('ZOMATO'), 'ETERNAL')
})

test('fallback letter vs initials', () => {
  assert.equal(stockLogoFallbackLetter('NIFTY'), 'N')
  assert.equal(stockLogoFallbackInitials('RELIANCE'), 'RE')
})

test('custom baseUrl resolver', () => {
  const r = createStockLogoResolver({ baseUrl: 'https://cdn.example.com' })
  assert.equal(r.stockLogoUrl('TCS'), 'https://cdn.example.com/stock-logos/TCS.svg')
})

test('no host is baked in — absolute URLs need an explicit baseUrl', () => {
  assert.equal(stockLogoUrl('SBIN'), '/stock-logos/SBIN.svg')
  const r = createStockLogoResolver({ baseUrl: 'https://cdn.example.com' })
  assert.equal(r.stockLogoUrl('SBIN'), 'https://cdn.example.com/stock-logos/SBIN.svg')
})
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { stockLogoApiSymbol } from './resolve.js'

/**
 * Node-only entry. Kept out of the main export so browser bundles never pull in
 * `node:fs` / `node:path`.
 */

/** Absolute path to the bundled SVG directory — copy this into your public folder. */
export const logosDir = fileURLToPath(new URL('../logos/', import.meta.url))

/** Absolute path to one bundled SVG, or null when that ticker has no logo. */
export function logoFilePath(symbol: string): string | null {
  const file = path.join(logosDir, `${stockLogoApiSymbol(symbol)}.svg`)
  return existsSync(file) ? file : null
}

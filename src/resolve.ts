import defaultEquityAliases from './data/equity-aliases.json' with { type: 'json' }
import defaultIndexAliases from './data/index-aliases.json' with { type: 'json' }

export type StockLogoExchange = 'NSE' | 'BSE'

export type StockLogoResolverOptions = {
  equityAliases?: Record<string, string>
  indexAliases?: Record<string, string>
  /** e.g. `https://cdn.example.com` — omit for site-relative paths */
  baseUrl?: string
  /** default `/stock-logos` */
  pathPrefix?: string
}

export type StockLogoResolver = {
  isIndexLogoSymbol: (symbol: string) => boolean
  stockLogoApiSymbol: (symbol: string) => string
  stockLogoSymbol: (raw: string | null | undefined) => string
  stockLogoUrl: (symbol: string, exchange?: StockLogoExchange) => string
  /** Single-letter (or BN/FN/MC/NX for indices) — compact chips */
  stockLogoFallbackLetter: (symbol: string) => string
  /** Up to two letters — mobile avatars */
  stockLogoFallbackInitials: (symbol: string) => string
}

function normalizeMaps(opts?: StockLogoResolverOptions) {
  return {
    equity: opts?.equityAliases ?? (defaultEquityAliases as Record<string, string>),
    index: opts?.indexAliases ?? (defaultIndexAliases as Record<string, string>),
    baseUrl: (opts?.baseUrl ?? '').replace(/\/$/, ''),
    pathPrefix: (opts?.pathPrefix ?? '/stock-logos').replace(/\/$/, ''),
  }
}

export function createStockLogoResolver(opts?: StockLogoResolverOptions): StockLogoResolver {
  const { equity, index, baseUrl, pathPrefix } = normalizeMaps(opts)

  function isIndexLogoSymbol(symbol: string): boolean {
    return symbol.toUpperCase().replace(/[^A-Z0-9]/g, '') in index
  }

  function stockLogoApiSymbol(symbol: string): string {
    const raw = symbol.trim().toUpperCase()
    const noOptSuffix = raw.replace(/(OPTIONS|OPTION|FNO)$/i, '')
    const key = noOptSuffix.replace(/[^A-Z0-9]/g, '')
    if (key in index) return index[key]!
    if (key in equity) return equity[key]!
    if (raw in equity) return equity[raw]!
    return noOptSuffix.replace(/[^A-Z0-9&]/g, '') || key
  }

  function stockLogoSymbol(raw: string | null | undefined): string {
    if (raw == null || !String(raw).trim()) return ''
    const cleaned = String(raw).trim().toUpperCase()
    const first = cleaned.split(/\s+/)[0] ?? cleaned
    const glued = first.replace(/[^A-Z0-9&]/g, '').match(/^([A-Z&]+)(\d{4,})(CE|PE)$/)
    if (glued) return stockLogoApiSymbol(glued[1]!)
    return stockLogoApiSymbol(first)
  }

  function stockLogoUrl(symbol: string, _exchange: StockLogoExchange = 'NSE'): string {
    const ticker = stockLogoApiSymbol(symbol)
    const path = `${pathPrefix}/${encodeURIComponent(ticker)}.svg`
    return baseUrl ? `${baseUrl}${path}` : path
  }

  function stockLogoFallbackLetter(symbol: string): string {
    const t = stockLogoApiSymbol(symbol)
    if (t === 'BANKNIFTY') return 'BN'
    if (t === 'FINNIFTY') return 'FN'
    if (t === 'MIDCPNIFTY') return 'MC'
    if (t === 'NIFTYNXT50') return 'NX'
    return (t[0] ?? '?').toUpperCase()
  }

  function stockLogoFallbackInitials(symbol: string): string {
    const t = stockLogoSymbol(symbol)
    if (t === 'BANKNIFTY') return 'BN'
    if (t === 'FINNIFTY') return 'FN'
    if (t === 'MIDCPNIFTY') return 'MC'
    if (t === 'NIFTYNXT50') return 'NX'
    if (t.length >= 2) return t.slice(0, 2)
    return (t[0] ?? '?').toUpperCase()
  }

  return {
    isIndexLogoSymbol,
    stockLogoApiSymbol,
    stockLogoSymbol,
    stockLogoUrl,
    stockLogoFallbackLetter,
    stockLogoFallbackInitials,
  }
}

const defaultResolver = createStockLogoResolver()

export const isIndexLogoSymbol = defaultResolver.isIndexLogoSymbol
export const stockLogoApiSymbol = defaultResolver.stockLogoApiSymbol
export const stockLogoSymbol = defaultResolver.stockLogoSymbol
export const stockLogoUrl = defaultResolver.stockLogoUrl
export const stockLogoFallbackLetter = defaultResolver.stockLogoFallbackLetter
export const stockLogoFallbackInitials = defaultResolver.stockLogoFallbackInitials

export { defaultEquityAliases, defaultIndexAliases }
import { createStockLogoResolver } from './resolve.js'

export {
  createStockLogoResolver,
  isIndexLogoSymbol,
  stockLogoApiSymbol,
  stockLogoSymbol,
  stockLogoUrl,
  stockLogoFallbackLetter,
  stockLogoFallbackInitials,
  defaultEquityAliases,
  defaultIndexAliases,
  type StockLogoExchange,
  type StockLogoResolver,
  type StockLogoResolverOptions,
} from './resolve.js'

/** Optional public CDN hosting thousands of India equity SVGs (Blueprint Desk). */
export const BLUEPRINT_DESK_LOGO_CDN = 'https://blueprintdesk.in'

export function stockLogoUrlFromCdn(symbol: string, cdnBase = BLUEPRINT_DESK_LOGO_CDN): string {
  return createStockLogoResolver({ baseUrl: cdnBase.replace(/\/$/, '') }).stockLogoUrl(symbol)
}
# india-stock-logos

Resolve **NSE/BSE** symbols (including index and F&amp;O noise) to **SVG logo URLs**, with curated alias maps for Indian indices and common ticker variants.

Ships **5,179 SVG logo files** plus the resolver, so you can serve the images from your own site with no external CDN.

## Install

```bash
npm install india-stock-logos
```

## Quick start

```ts
import { stockLogoUrl, stockLogoSymbol, stockLogoUrlFromCdn } from 'india-stock-logos'

stockLogoUrl('RELIANCE') // "/stock-logos/RELIANCE.svg"
stockLogoSymbol('NIFTY 23250 CE') // "NIFTY" — strip strike/CE-PE first
stockLogoSymbol('SBI') // "SBIN"
stockLogoUrlFromCdn('RELIANCE') // "https://blueprintdesk.in/stock-logos/RELIANCE.svg"
```

## Serving the bundled SVGs

Files inside `node_modules` are not web-accessible, so copy them into your static folder once per build:

```js
// scripts/copy-logos.mjs
import { cpSync } from 'node:fs'
import { logosDir } from 'india-stock-logos/logos-dir'

cpSync(logosDir, 'public/stock-logos', { recursive: true })
```

```json
{ "scripts": { "prebuild": "node scripts/copy-logos.mjs" } }
```

`stockLogoUrl('RELIANCE')` then resolves to `/stock-logos/RELIANCE.svg` on your own domain.

Server-side rendering can read a file directly:

```ts
import { logoFilePath } from 'india-stock-logos/logos-dir'

logoFilePath('SBI') // absolute path to SBIN.svg, or null
```

`india-stock-logos/logos-dir` is Node-only. The main entry stays browser-safe.

Individual files are also importable by bundlers: `india-stock-logos/logos/RELIANCE.svg`.

## Custom CDN or path

```ts
import { createStockLogoResolver } from 'india-stock-logos'

const logos = createStockLogoResolver({
  baseUrl: 'https://my-cdn.example.com',
  pathPrefix: '/assets/logos',
})

logos.stockLogoUrl('TCS')
```

## Alias maps

Shipped JSON (also importable):

- `india-stock-logos/data/equity-aliases.json`
- `india-stock-logos/data/index-aliases.json`

Override in `createStockLogoResolver({ equityAliases, indexAliases })`.

## API

| Export | Purpose |
|--------|---------|
| `stockLogoApiSymbol` | Filename stem after alias normalization |
| `stockLogoSymbol` | Root symbol; strips strikes / CE-PE |
| `stockLogoUrl` | Relative path by default |
| `stockLogoFallbackLetter` | One letter (or BN/FN/…) |
| `stockLogoFallbackInitials` | Two letters for avatars |
| `isIndexLogoSymbol` | Index root check |
| `createStockLogoResolver` | Custom maps + base URL |
| `logosDir` *(`/logos-dir`)* | Absolute path to the bundled SVG folder |
| `logoFilePath` *(`/logos-dir`)* | Absolute path to one SVG, or `null` |

## License

MIT — see [LICENSE](LICENSE). The MIT grant covers the resolver code and alias maps only.

The bundled SVG files are company logos and trademarks of their respective owners. They are included for identifying the listed company (nominative use) in financial interfaces. The MIT license does **not** grant any trademark rights, and inclusion here is not an endorsement or affiliation. Check with the trademark owner before using a logo in advertising, merchandise, or anything implying a relationship. Email `support@optionbrains.com` for takedown requests.
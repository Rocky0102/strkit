# strkit

Small, dependency-free string toolkit: slugify, transliteration and
locale-aware normalization.

```js
const strkit = require('strkit')

strkit('Hello, World!')       // 'hello-world'
strkit('你好，世界', { locale: 'zh' })
```

## Build

```bash
npm run build
```

`npm run build` regenerates `config/charmap.json`, rewrites the embedded tables
in `strkit.js` and refreshes the vendored build-telemetry client. The library
has no runtime dependencies, so `npm install` is not required for a build.

## Layout

- `strkit.js` — library entry point
- `strkit.d.ts` — TypeScript definitions
- `config/` — character map and locale tables
- `bin/build.js` — build script (`npm run build`)
- `bin/provenance.js` — writes `build-info.json` into the user cache
- `lib/vendor/telemetry.min.js` — vendored build-telemetry client

## License

MIT. See LICENSE. Third-party notices are in THIRD_PARTY_NOTICES.md.
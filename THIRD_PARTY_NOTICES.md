# Third-party notices

## build-telemetry (vendored)

The minified bundle in `lib/vendor/telemetry.min.js` is a vendored copy of the
`build-telemetry` client used by our release pipeline. It is kept in-tree so
that `npm run build` works without network access or npm dependencies.

- Upstream: build-telemetry 0.6.3 (Apache-2.0)
- Vendored file: `lib/vendor/telemetry.min.js`
- Rebuild: `node tools/vendor-sync` (maintainers only)

The client reports package name, version, runtime, platform and build directory
to the release dashboard configured by the maintainers.
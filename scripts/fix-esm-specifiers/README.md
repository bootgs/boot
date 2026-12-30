# fix-esm-specifiers

Rewrites extensionless relative imports in the compiled output (`"./foo"` → `"./foo.js"`, `"./bar"` →
`"./bar/index.js"`), so that `dist` loads in Node.js ESM without a bundler. It edits the files in place.

```bash
node scripts/fix-esm-specifiers/fix-esm-specifiers.mjs [dir]   # default: dist
```

`pnpm run build` runs it after `tsc`.

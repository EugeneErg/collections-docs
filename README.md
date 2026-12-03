# collections docs

The documentation site of [eugeneerg/collections](https://github.com/EugeneErg/Collections) and its packages: https://eugeneerg.github.io/collections-docs/

The guides live here, in `docs/guide/`. The package pages are built from the readme of each package's repository (`scripts/packages.mjs`), so a package is documented in one place; the site is rebuilt every night to follow them.

```bash
npm ci
npm run dev                                  # readmes from GitHub
READMES_FROM=~/src npm run dev               # readmes from local clones in ~/src/<repo>
```

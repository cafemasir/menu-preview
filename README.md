# Café Masir sample menu

Source for the GitHub-only synchronization test at
https://cafemasir.github.io/menu-preview/. This is a public sample deployment.

Install with `npm ci` and build with `npm run build`. The static build uses
`/menu-preview/` as its base. Publish the generated files with an empty
`.nojekyll` at the root of the `preview-pages` branch in
`cafemasir/menu-preview`. The build includes a fictional seed catalog in
`catalog/menu.json` and generated sample photos. The page requests the catalog
from the same origin and polls every 30 seconds while visible. A failed refresh
keeps any menu already displayed.

CafePOS updates only `catalog/menu.json` and content-addressed WebP images
under `catalog/photos/`. Preserve the live catalog subtree when replacing the
site build later. The manifest lists active products only. Its revision is the
SHA-256 of the canonical sorted-key JSON array of public products.

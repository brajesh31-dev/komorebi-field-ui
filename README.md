# Komorebi Field UI
Twelve original woodland manga UI components built as a botanical adventure notebook. Character-led imagery, tactile field objects and honest local interactions make each chapter an independent component rather than a decorative dashboard.

[Live interactive gallery](https://brajesh31-dev.github.io/komorebi-field-ui/)

| Chapter | Component | Function |
| --- | --- | --- |
| Clover Count | quadrat-sampler | Equal-area presence estimation and undo |
| Bloom Letters | phenology-calendar | Dated plant-stage observations |
| Ridge Lines | trail-gradient | Elevation, signed grades and totals |
| Leaf Archive | specimen-cabinet | Editable specimen records |
| Rainkeeper | rainfall-collector | Missing-aware rainfall totals |
| Season Window | canopy-comparator | Registered seasonal image compare |
| Quiet Watch | observation-timer | Monotonic countdown |
| Map Layers | biome-legend | Actual SVG layer controls |
| Berry Wash | sample-dilution | Harmless coloured-water mixing |
| Clue Folio | evidence-checklist | Observation evidence completeness |
| Trail Pack | packing-matrix | Gear weights and allowance |
| Field Letters | observation-export | Validated local CSV export |

Each folder has standalone HTML/CSS/JS, an original WebP (Season Window has two), documentation, MIT license and a package manifest. The gallery has its own illustrated cover. All controls function without external runtime dependencies, tracking or APIs. Examples are illustrative and not real-world scientific, safety or species-identification guidance.

Serve the collection root via a local static server (for example `python -m http.server 8000`) to try the gallery, or open each chapter's HTML independently. For local archives, `npm pack .` creates the collection package and `npm pack ./quadrat-sampler` creates a standalone component package. The package names are reserved, no registry publication.

Browser behavior and offline package installation gate the GitHub Pages deployment. Run `PLAYWRIGHT_MODULE=playwright node tools/verify-all.cjs` with Playwright installed, and `bash tools/verify-pack.sh`. No npm staging or publishing.

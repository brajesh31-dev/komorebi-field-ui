# Komorebi Field UI

**An independent woodland manga field journal by Brajesh Kumar.** Twelve functional browser-native controls combine original character-led illustrations, tactile field objects and actual local state. A wooden quadrat records selected cells, a calendar holds dated observations, a folded contour map traces elevations, and notebooks preserve edits and reversible records. The collection is not a dashboard with decorative art.

[Interactive gallery](https://brajesh31-dev.github.io/komorebi-field-ui/) · [Design](DESIGN.md) · [Developer documentation](docs/README.md)

![Original field journey anthology cover](art/field-journey-cover.webp)

## Contents

- [Current source](#current-source)
- [Twelve chapters](#twelve-chapters)
- [Visual direction](#visual-direction)
- [Get started](#get-started)
- [Local source packages](#local-source-packages)
- [Integration and accessibility](#integration-and-accessibility)
- [Verification](#verification)
- [Privacy and safe interpretation](#privacy-and-safe-interpretation)
- [Maintenance and rights](#maintenance-and-rights)

## Current source

| Audited source inventory | Count |
|---|---:|
| Existing standalone chapters | 12 |
| Root umbrella source manifest | 1 |
| Original local WebP files (including cover) | 14 |
| New controls in current maintenance | 0 |
| Public npm availability asserted | 0 |

Baseline 0092dc2 contains 109 tracked paths; this maintenance preserves all twelve chapters, names, runtime, illustrations and gallery design. Source availability is not a new hosted Pages or release claim. Existing source archive manifests contain artwork. Separately reviewed code-only distribution has eleven eligible candidates, with Canopy Comparator held source-only because the runtime references its two dedicated seasonal scene assets. No art/media in code-only artifacts, no npm submission.

## Twelve chapters

| Chapter | Actual interaction | Standalone | Usage |
|---|---|---|---|
| Clover Count | Mark equal-area 5×5 cells; 4 percentage points each, undo clears/restores actual marks | [Open](quadrat-sampler/index.html) | [Guide](quadrat-sampler/README.md) |
| Bloom Letters | Dated plant-stage diary, real months/leap years, selection, filter and remove | [Open](phenology-calendar/index.html) | [Guide](phenology-calendar/README.md) |
| Ridge Lines | Five editable elevations, signed grades, total ascent/descent; last valid chart | [Open](trail-gradient/index.html) | [Guide](trail-gradient/README.md) |
| Leaf Archive | Search/filter/sort, select, add and remove local specimen records | [Open](specimen-cabinet/index.html) | [Guide](specimen-cabinet/README.md) |
| Rainkeeper | Twelve editable monthly readings, zero distinct from missing, dynamic tube scale | [Open](rainfall-collector/index.html) | [Guide](rainfall-collector/README.md) |
| Season Window | Registered fictional summer/autumn image comparison with reversible reveal | [Open](canopy-comparator/index.html) | [Guide](canopy-comparator/README.md) |
| Quiet Watch | Monotonic local countdown, pause/resume/reset and presets | [Open](observation-timer/index.html) | [Guide](observation-timer/README.md) |
| Map Layers | Rename, show/hide and change opacity of 3 fictional SVG overlays | [Open](biome-legend/index.html) | [Guide](biome-legend/README.md) |
| Berry Wash | Benign fictional colored-water proportions with valid bounds and unit changes | [Open](sample-dilution/index.html) | [Guide](sample-dilution/README.md) |
| Clue Folio | Six reversible observation evidence marks and exact completeness | [Open](evidence-checklist/index.html) | [Guide](evidence-checklist/README.md) |
| Trail Pack | Editable gear weights and budget, signed remaining and overage | [Open](packing-matrix/index.html) | [Guide](packing-matrix/README.md) |
| Field Letters | File, remove/undo and export validated local records as UTF-8 CSV | [Open](observation-export/index.html) | [Guide](observation-export/README.md) |

## Visual direction

![Woodland surveyor and quadrat scene](quadrat-sampler/assets/woodland-survey.webp)

Warm cream paper, sage, terracotta and washed-blue watercolor surfaces distinguish this botanical manga adventure from ink-heavy technology interfaces. Use the actual physical metaphor: a marked quadrat cell represents one recorded sample, glass tube height follows the entered rainfall, the pocket watch follows elapsed time, and a map overlay follows its actual opacity. Original naturalist character images and speech communicate state, not replace native controls or actual readouts.

![Registered summer canopy scene](canopy-comparator/assets/summer-canopy.webp)

Season Window's two aligned original fictional scenes retain the same composition and compare image reveal width. They are not real monitoring photographs. Completeness in Clue Folio is a count of six checked observations, not confidence in plant identification. The bounded models are illustrative and do not establish safety, real ecology, environmental data, trail guidance or scientific validation. See [DESIGN](DESIGN.md), [motion](docs/motion.md) and [privacy](docs/privacy.md).

## Get started

Serve the authorized checkout over HTTP, with no external runtime dependencies.

```sh
git clone https://github.com/brajesh31-dev/komorebi-field-ui.git
cd komorebi-field-ui
python -m http.server 8000 --bind 127.0.0.1
```

Visit http://127.0.0.1:8000/ to inspect the real selected chapter iframe, searchable illustrated index and direct standalone link. Visit http://127.0.0.1:8000/quadrat-sampler/index.html for an independent example. Use fictional records; stop server after review. Each component is its own markup, stylesheet, script and artwork, plus source README, license and package metadata. The gallery uses a single selected preview, not twelve live initialized preview documents.

```text
komorebi-field-ui/
  index.html, gallery.css, gallery.js
  art/                      original anthology cover
  quadrat-sampler/
    index.html, quadrat-sampler.js, quadrat-sampler.css
    assets/                 dedicated local WebP
    README.md, LICENSE, package.json
  <eleven companion folders>
  tools/                    thirteen browser test scripts and pack gate
  docs/                     developer/maintenance guidance
```

## Local source packages

These existing manifest commands pack artwork-bearing source for local review, not original-code-only redistributable artifacts. No public npm staging/submission.

| Chapter | Local source pack command |
|---|---|
| Clover Count | `npm pack ./quadrat-sampler --offline --ignore-scripts` |
| Bloom Letters | `npm pack ./phenology-calendar --offline --ignore-scripts` |
| Ridge Lines | `npm pack ./trail-gradient --offline --ignore-scripts` |
| Leaf Archive | `npm pack ./specimen-cabinet --offline --ignore-scripts` |
| Rainkeeper | `npm pack ./rainfall-collector --offline --ignore-scripts` |
| Season Window | `npm pack ./canopy-comparator --offline --ignore-scripts` |
| Quiet Watch | `npm pack ./observation-timer --offline --ignore-scripts` |
| Map Layers | `npm pack ./biome-legend --offline --ignore-scripts` |
| Berry Wash | `npm pack ./sample-dilution --offline --ignore-scripts` |
| Clue Folio | `npm pack ./evidence-checklist --offline --ignore-scripts` |
| Trail Pack | `npm pack ./packing-matrix --offline --ignore-scripts` |
| Field Letters | `npm pack ./observation-export --offline --ignore-scripts` |
| Umbrella source | `npm pack . --offline --ignore-scripts` |

Inspect archive entries and install into an authorized disposable consumer with `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. Read [integration](docs/integration.md) and [release planning](docs/release-planning.md). Local packaging success does not verify hosted deployment or eligibility for public distribution.

## Integration and accessibility

Each chapter enhances the exact standalone DOM, not one common custom-element API. Preserve expected markup IDs, relative asset paths, native controls and documented event detail. Use isolated same-origin documents for multiple instances. Native buttons, form fields, selects, ranges, checkboxes and meaningful state readouts must remain accessible. Check real keyboard/focus, pointer/touch, actual model bounds, invalid outcomes, cancellation/reset and reduced motion. The comparison divider remains operable as a native range. Character caption, physical metaphor, value count and visible status describe the same state.

See [integration](docs/integration.md) for actual source event names/detail and [accessibility](docs/accessibility.md) for component-specific expectations. No source or art changed in this documentation maintenance.

## Verification

The existing [verify-all script](tools/verify-all.cjs) requires exactly thirteen test scripts (twelve chapters plus gallery) and runs each actual Playwright test. The existing [archive checker](tools/verify-pack.sh) builds and installs thirteen source archives (including artwork) offline. The [Pages workflow](.github/workflows/gallery.yml) checks browser and archive gates before staging and deployment from main. Its Playwright dependency is pinned at 1.56.0. Existing timer cue source remains unchanged; the maintenance test uses a silent mock and asserts cue lifecycle without generating/playing sound. Hosted exact-run verification remains pending. [Testing](docs/testing.md) documents exact entry points, expected model tests and evidence limitations.

## Privacy and safe interpretation

All observations are fictional or user-entered local session data. Do not enter real private records or exact sensitive locations. Export Field Letters uses validated local date/time, title and note with optional broad location; existing CSV escaping protects leading formula-like text, but always review exports and never treat it as blanket security. No environmental data provider or real scientific/safety authority. Do not identify or consume a plant from evidence checklist; sample dilution is benign colored-water illustration only, not chemical, medical or laboratory guidance. Timer requires open page, not alarm service. Review [privacy](docs/privacy.md) and [SECURITY](SECURITY.md).

## Maintenance and rights

Original MIT code notice remains [LICENSE](LICENSE). Generated scene assets are distinct original visual artwork with no anime franchise affiliation. No blanket rights over underlying tools or third-party works are asserted. No artwork/media distribution in proposed code-only artifacts; Canopy Comparator remains source-only while its two linked images remain in gallery source. No new sound, actual playback, new components or new repository.

- [CONTRIBUTING](CONTRIBUTING.md) — meaningful existing-source improvements and one real path per commit.
- [SUPPORT](SUPPORT.md) and [CODE_OF_CONDUCT](CODE_OF_CONDUCT.md) — reproducible reports and respectful review.
- [CHANGELOG](CHANGELOG.md), [governance](docs/governance.md), [release planning](docs/release-planning.md) — honest evidence, retained 12-control scope, source vs live vs release.

## Reviewed code-only release boundary

The eleven reviewed original-code controls plus the umbrella are prepared for GitHub-only preview distribution, with exact JavaScript, CSS and event detail type declarations. Canopy Comparator remains source-gallery-only because its illustrated state machine depends on fixed seasonal artwork. All twelve original demos remain available and all artwork stays in source, not new registry archives. The 12 public GitHub Packages and 12 named releases have been verified, with 36 matching release attachment digests, 33 immutable jsDelivr runtime/style/type source byte matches and 140 exact event snapshots across source and both installed forms. The 24 npm-ready archives are verified offline, not submitted. [Releases](https://github.com/brajesh31-dev/komorebi-field-ui/releases) · [Release workflow](https://github.com/brajesh31-dev/komorebi-field-ui/actions/runs/51968797783) · [Durable inventory](docs/STAGING-INVENTORY.md). [Distribution and precise install coordinates](docs/DISTRIBUTION.md).

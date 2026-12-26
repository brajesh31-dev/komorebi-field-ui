# Original-code-only distribution and integration

## Twelve illustrated demos, eleven code-only release candidates

Komorebi Field UI contains twelve existing local interactive field-journal controls and fourteen original WebP illustrations. The original software is MIT; the user-authorized new registry archive is narrower than the original illustrated source. Eleven original JavaScript/CSS modules and source-specific event-detail declarations are eligible for code-only packaging. Canopy Comparator remains a source-gallery-only control because its runtime directly selects the two original seasonal scene image paths. No broken package or separate illustration is shipped. The full source and all original gallery art remain available and unchanged. Observation Timer retains the original opt-in cue source, with no new music, audio or recording generated in the new package preparation or tests.

The existing controls enhance specific light-DOM roots with native form elements and data hooks; they are not custom element tags or invented framework render functions. Use the original documented markup and labels, and load the runtime after the relevant root exists. Multiple components with fixed IDs need scoped independent contexts. Include exact CSS and provide your own legally usable imagery if your consumer markup calls for an image. TypeScript declarations describe actual event detail only, not JavaScript runtime exports. The new archive does not include standalone demo HTML, illustrations, audio tracks, fonts, gallery pages or third-party media.

## Channels and package count

| Channel | Scope | Count |
|---|---|---:|
| GitHub Packages (12 public code-only previews verified) | @brajesh31-dev | 12 |
| npm personal (stage-ready only) | @brajesh31 | 12 |
| npm organization (stage-ready only) | @brajesh31-dev | 12 |
| Named umbrella and component GitHub prereleases (verified) | repository | 12 |

Version 0.1.0 is a preview. The umbrella includes eleven component subpaths and stylesheet exports; each individual package includes its exact runtime/style/type files. No dependencies are added. Install only after that version is actually verified available in the intended registry. Public npm and GitHub Packages are distinct even when using the same organization scope. No real public npm staging or publication is asserted. The source-only [Canopy Comparator](../canopy-comparator/README.md) is excluded from the code-only archive.

## Exact eligible package coordinates

| Existing control | Umbrella subpath | GitHub install command |
|---|---|---|
| [Clover Count](../quadrat-sampler/README.md) | `./quadrat-sampler` | `npm install @brajesh31-dev/komorebi-quadrat-sampler@0.1.0 --registry=https://npm.pkg.github.com` |
| [Bloom Letters](../phenology-calendar/README.md) | `./phenology-calendar` | `npm install @brajesh31-dev/komorebi-phenology-calendar@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ridge Lines](../trail-gradient/README.md) | `./trail-gradient` | `npm install @brajesh31-dev/komorebi-trail-gradient@0.1.0 --registry=https://npm.pkg.github.com` |
| [Leaf Archive](../specimen-cabinet/README.md) | `./specimen-cabinet` | `npm install @brajesh31-dev/komorebi-specimen-cabinet@0.1.0 --registry=https://npm.pkg.github.com` |
| [Rainkeeper](../rainfall-collector/README.md) | `./rainfall-collector` | `npm install @brajesh31-dev/komorebi-rainfall-collector@0.1.0 --registry=https://npm.pkg.github.com` |
| [Quiet Watch](../observation-timer/README.md) | `./observation-timer` | `npm install @brajesh31-dev/komorebi-observation-timer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Map Layers](../biome-legend/README.md) | `./biome-legend` | `npm install @brajesh31-dev/komorebi-biome-legend@0.1.0 --registry=https://npm.pkg.github.com` |
| [Berry Wash](../sample-dilution/README.md) | `./sample-dilution` | `npm install @brajesh31-dev/komorebi-sample-dilution@0.1.0 --registry=https://npm.pkg.github.com` |
| [Clue Folio](../evidence-checklist/README.md) | `./evidence-checklist` | `npm install @brajesh31-dev/komorebi-evidence-checklist@0.1.0 --registry=https://npm.pkg.github.com` |
| [Trail Pack](../packing-matrix/README.md) | `./packing-matrix` | `npm install @brajesh31-dev/komorebi-packing-matrix@0.1.0 --registry=https://npm.pkg.github.com` |
| [Field Letters](../observation-export/README.md) | `./observation-export` | `npm install @brajesh31-dev/komorebi-observation-export@0.1.0 --registry=https://npm.pkg.github.com` |

Future npm package coordinates use @brajesh31 for personal and @brajesh31-dev for the existing organization, once a future version is officially published. Use a registry-specific npm configuration without committing credentials. Browser module examples assume the source root already exists and your bundler resolves package and CSS imports.

```js
import "@brajesh31-dev/komorebi-field-ui/quadrat-sampler";
// If the bundler supports CSS imports:
import "@brajesh31-dev/komorebi-field-ui/quadrat-sampler/style.css";
```

See the actual [Quadrat Sampler guide](../quadrat-sampler/README.md) and documented DOM. An individual package can be used in place of the umbrella subpath. The source has native event emissions and local visual state, not a universal mount API. Type-only imports provide the exact event detail types; do not import those type names as runtime values. Native browser imports require a bundler or import map to resolve bare specifiers.

## Reproducible archive preparation

Use an exact verified 40-character SHA, Node 24.24.0 and npm 11.21.3; choose a fresh output directory. The builder checks original-code roster membership, license, exact source JS/CSS/type hashes, no separate art/media, exact tar files, npm integrity, offline install and installed source byte comparisons.

```sh
node tools/prepare-code-only.mjs . /tmp/komorebi-personal brajesh31 npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/komorebi-org brajesh31-dev npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/komorebi-github brajesh31-dev github EXACT_SHA
```

The full gallery workflow retains all original responsive standalone interactions; a separate event-contract suite observes actual source event snapshots, and installed package mode exercises eleven eligible controls with source markup and original imagery as test fixtures only. Package tests verify installed exact JS/CSS response bytes and URLs. The original optional timer cue is verified with a silent mock; new event verification disables the audio contexts and avoids playback entirely. TypeScript checks compile declarations against the DOM event interfaces.

## GitHub releases and deferred npm staging

The manual GitHub-only preview workflow requires successful gallery/Pages, archive and documentation/type workflows on an exact main SHA. It publishes code-only previews to GitHub Packages with public access and preview tag. Each named component and umbrella prerelease attaches the exact tarball, evidence JSON and SHA-256 checksum. Reconcile any partial jobs against actual published package/release records before retrying.

The owner has explicitly deferred actual public npm staging. The preparation workflow does not submit to public npm. After future explicit instruction, use the [official npm staged publishing process](https://docs.npmjs.com/staged-publishing/) respecting reservation capacity, immutable version identity and owner personal approval/2FA. Reconstruct any expired temporary artifact from exact source and same tool versions, and match all durable archive digests before submitting. GitHub publication is separate from public npm. No registry limit bypass or account-setting changes.

## Scope and safety

These are fictional local field-journal controls and example models, not remote data collection or professional scientific measurement equipment. Respect any sensitive user observations, export files, and local browser storage. Read [security](../SECURITY.md), [privacy](privacy.md), [architecture](architecture.md), [testing](testing.md) and [integration](integration.md). Preserve original notices and do not distribute separately excluded gallery assets. For bug reports give exact package/version, source SHA, nonsensitive reproducible input, native interaction and actual/expected event state.

# Architecture

At audited source 0092dc2 this woodland field-journal collection contains twelve independent chapter folders, 109 tracked paths, fourteen WebP files and one root umbrella manifest. Runtime uses browser-native static HTML, CSS and JavaScript, not a general framework or backend.

| Path | Responsibility |
|---|---|
| [index.html](../index.html) | Root illustrated gallery, selected preview, search/index |
| [gallery.js](../gallery.js) | Chapter data, cards, selected frame, filter and resize/focus lifecycle |
| [gallery.css](../gallery.css) | Gallery editorial visual layout |
| [package.json](../package.json) | Actual umbrella source membership |
| [tools/verify-all.cjs](../tools/verify-all.cjs) | Exact count and execution of 13 test scripts |
| [tools/verify-pack.sh](../tools/verify-pack.sh) | Existing source archive local install checks |
| [Pages workflow](../.github/workflows/gallery.yml) | Hosted verify, artifact and deployment |

Each root chapter record is a slug, title, category, description and illustration filename. Gallery creates cards using DOM APIs and literal text. One selected source iframe loads actual chapter HTML; selecting a new chapter updates title, description, standalone link and pressed states. User selection scrolls to preview and moves focus to the title, using instant scrolling for reduced motion. Search trims/lowercases a query and matches substring across chapter metadata, derives visible count and hides others. It does not change the selected chapter model. ResizeObserver is disconnected on iframe load and tracks new main content; image load/resize triggers fit.

```mermaid
flowchart LR
 U[Native input or button] --> M[Local chapter model]
 M --> S[Text state / native value]
 M --> A[Field object and original scene feedback]
 M --> E[Bubbling komorebi event]
 E --> C[Optional local consumer]
```

Each script enhances component-specific DOM IDs and generates additional native nodes as required. Independent documents avoid ID/global conflicts. The iframe demonstrates actual standalone behavior but is not a security boundary for untrusted source. Events describe model/render results, not external transactions or scientific evidence; a consumer must separately establish its own data and side-effect constraints.

The static workflow runs all thirteen existing tests, local source archive installs, stages root manifest files and deploys main after success. Existing stage includes artwork; original-code-only artifact review is separate, eleven candidates with Canopy Comparator held source-only. See [integration](integration.md), [testing](testing.md) and [release planning](release-planning.md).

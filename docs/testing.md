# Verification and evidence

The baseline 0092dc2 contains twelve existing chapter directories and fourteen local WebP (including cover). Existing source tests provide exact entry points, not a new passing hosted result. Current maintenance preserves all chapters, art and behavior.

## Existing local commands

```sh
node --check gallery.js
PLAYWRIGHT_MODULE=playwright node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The aggregate runner enumerates exactly 13 test-[a-z]+ scripts, launches each in sorted order and exits on a failing status. The existing Pages workflow installs Playwright 1.56.0 and Chromium in runner temp, sets PLAYWRIGHT_MODULE. If browser/runtime unavailable, report exact limitation; do not substitute made-up success. Existing timer test formerly enabled optional sound; maintained test replaces audio context with silent mock and asserts cue lifecycle without generating/playing audio. Do not execute previous sound-producing branch.

The pack script iterates root and twelve actual manifest directories, packs with lifecycle scripts disabled, installs offline in disposable directory, validates package metadata and expected HTML/JS/CSS/README/LICENSE/WebP or umbrella demo paths. Existing source-review archives contain illustrations; this does not establish original-code-only artifacts. See [release planning](release-planning.md).

## Actual regression entry points

| Existing suite | Source-specific proof to retain |
|---|---|
| [test-quadrat.cjs](../tools/test-quadrat.cjs) | Actual 25-cell selection, percentage and undo/clear |
| [test-phenology.cjs](../tools/test-phenology.cjs) | Real calendar date/month navigation, record and filter state |
| [test-gradient.cjs](../tools/test-gradient.cjs) | Signed grade, actual totals, invalid/resets |
| [test-cabinet.cjs](../tools/test-cabinet.cjs) | Actual record filing, filters, selection/sort and removal |
| [test-rainfall.cjs](../tools/test-rainfall.cjs) | Blank versus zero, actual totals/mean, clear/reset |
| [test-canopy.cjs](../tools/test-canopy.cjs) | Actual image registration/reveal, keyboard/pointer, swap |
| [test-timer.cjs](../tools/test-timer.cjs) | 60/15s setup, elapsed, pause stability, resume/reset and done; silent cue lifecycle |
| [test-biome.cjs](../tools/test-biome.cjs) | Actual SVG layer visibility, opacity, legend and reset |
| [test-dilution.cjs](../tools/test-dilution.cjs) | Benign colored-water values, unit retention, invalid case |
| [test-evidence.cjs](../tools/test-evidence.cjs) | Real checked items, count/undo/clear |
| [test-packing.cjs](../tools/test-packing.cjs) | Packed weight, budget, overage, invalid/removal/reset |
| [test-export.cjs](../tools/test-export.cjs) | Actual records, validation, restore and exported CSV bytes |
| [test-gallery.cjs](../tools/test-gallery.cjs) | Twelve actual cards, search, selected iframe and standalone route |

At 930,390,320 CSS pixels (reduced-motion at 320 in existing suite), review actual keyboard/pointer, source image decode, state, and page errors/overflow. Manual screen-reader and broader visual checks remain separate. Use fictional records only and no real audio. Actual source assertions are not current test results without executed evidence.

The [workflow](../.github/workflows/gallery.yml) runs browser and pack verification, stages existing root manifest source and deploys main after success. Verify exact hosted run commit/status and public Pages behavior before claiming live. Code-only artifact checks and authorization are separate; no npm submission. Record test command, environment, result, exact revision and limitations. See [governance](governance.md).

## Verified hosted checkpoint

All exact source f45dbafc3d597536571fd5149d6bd2ce21dbab76 checks passed: [gallery/Pages](https://github.com/brajesh31-dev/komorebi-field-ui/actions/runs/51968374197), [scoped archives](https://github.com/brajesh31-dev/komorebi-field-ui/actions/runs/51968374331), [TypeScript/docs](https://github.com/brajesh31-dev/komorebi-field-ui/actions/runs/51968374213), and [CodeQL](https://github.com/brajesh31-dev/komorebi-field-ui/actions/runs/51968373681). Source event fixture checks cover 50 emitted snapshots across all twelve source demos; installed umbrella and individual modes each cover 45 emitted snapshots for eleven eligible controls, plus no-event checks where the source does not emit. Timer optional-cue invocation is silently mocked; event fixtures never activate playback. All 36 archive installs and 198 source/style/type comparisons and publication’s 36 release attachment checks passed.

# Standalone integration and events

Select an existing chapter by actual job from [the twelve-chapter index](../README.md#twelve-chapters). Each document has specific native markup, JavaScript and CSS, relative artwork paths, README and manifest. Do not invent a uniform custom-element API. Load actual script/markup in its own standalone document; multiple direct instances may conflict through component-specific IDs. An isolated same-origin frame preserves demonstration scope, not a guarantee against untrusted code.

```html
<iframe src="../quadrat-sampler/index.html" title="Clover Count local quadrat" loading="lazy"></iframe>
```

Example URL is relative to docs/; adjust to consumer page location. Within the chapter document, attach a listener to its root or ancestor to observe bubbling events. Native event bubbling does not cross iframe documents. The event may be emitted on initialization/render/reset in addition to user action; do not infer every notification is a new authorized user commit. Preserve actual state and event values rather than reconstructing from visual effects.

## Exact source event details

| Chapter | Bubbling event | Detail fields |
|---|---|---|
| [Clover Count](../quadrat-sampler/quadrat-sampler.js) | komorebi-cover-change | count, percentage, marked |
| [Bloom Letters](../phenology-calendar/phenology-calendar.js) | komorebi-phenology-change | selectedDate, records |
| [Ridge Lines](../trail-gradient/trail-gradient.js) | komorebi-gradient-change | elevations, ascent, descent, grades, distanceMetres |
| [Leaf Archive](../specimen-cabinet/specimen-cabinet.js) | komorebi-specimen-change | records, selected |
| [Rainkeeper](../rainfall-collector/rainfall-collector.js) | komorebi-rainfall-change | readings, recordedCount, total, mean |
| [Season Window](../canopy-comparator/canopy-comparator.js) | komorebi-canopy-change | left, right, leftReveal, rightReveal |
| [Quiet Watch](../observation-timer/observation-timer.js) | komorebi-timer-change | state, durationMs, remainingMs |
| [Map Layers](../biome-legend/biome-legend.js) | komorebi-biome-change | layers |
| [Berry Wash](../sample-dilution/sample-dilution.js) | komorebi-mixture-change | valid; if valid: startingStrength, targetStrength, volume, stockVolume, waterVolume, unit |
| [Clue Folio](../evidence-checklist/evidence-checklist.js) | komorebi-evidence-change | checked, count, total, completeness |
| [Trail Pack](../packing-matrix/packing-matrix.js) | komorebi-packing-change | items, budget, totalWeight, remaining, packedCount |
| [Field Letters](../observation-export/observation-export.js) | komorebi-observation-change | count, records |

Array/record details are copied by source where shown; a consumer should copy data for its own retention and not store real sensitive records. On invalid sample dilution the detail is only valid:false. Canopy percentages are image width reveal, not canopy measurement. Timer durationMs/remainingMs are milliseconds. Observation Export uses local timestamps without guessed timezone. Packed weights/budget are whole-gram local values per component source.

## Integrating source and reviewing packages

Serve the root locally as described in [README](../README.md). Keep actual native labels, keyboard and focus, validity, disabled state, reversal, reduced motion and local file/download behavior. Test actual record, value and event. Do not use this fictional journal as scientific, ecological, trail safety, species identification or laboratory guidance. Sample dilution is a benign colored-water model only.

Existing source archives include illustration assets and are for authorized local review; the separate code-only release candidates are eleven chapters (Canopy Comparator remains source-only because it relies on its two original scene assets). No public npm availability claim, artwork/media in code-only artifacts, or audio generation/playback. Consult [release planning](release-planning.md), [privacy](privacy.md), [testing](testing.md).

# Privacy and fictional model boundaries

Komorebi's woodland manga chapters use local session state and fictional sample observations. No actual weather provider, ecological database, geographic survey, location tracking, species recognition, hiking recommendation, remote record service or laboratory protocol is implied. The browser and hosting provider have their own policies; no blanket privacy claim applies.

## Data by chapter

- Clover Count estimates marked equal-area cells (not precision real-world cover measurement) and stores current marks and undo state.
- Bloom Letters and Leaf Archive keep dated observation/specimen records in memory, resetting on reload. The displayed illustration is not species identification. Use fictional labels and avoid private observations.
- Ridge Lines models five editable waypoints at fixed 500 m horizontal separation. Chart is vertically exaggerated; not real trail/safety advice.
- Rainkeeper accepts illustrative monthly numbers; blank is unmeasured, zero is a measurement. No weather feed.
- Season Window compares original registered summer/autumn illustrations, not real monitoring data. Percentages are image reveal, not canopy measurement.
- Quiet Watch is an in-page monotonic countdown, not a reliable background alarm. Optional existing cue source remains unchanged and silent test double used; no audio generated or played.
- Map Layers shows fictional SVG regions; names/visibility/opacity are local, no real geography.
- Berry Wash is benign colored-water illustration only, not chemical, medical or laboratory protocol. No real substance handling guidance.
- Clue Folio counts six evidence marks; percentage is completeness, not confidence, safety or edibility. Do not identify, handle or consume unknown plants based on it.
- Trail Pack computes signed budget difference from illustrative gear weights; not hiking safety advice.
- Field Letters stores local session records and explicitly downloads CSV. Real private location/time/notes should not be entered. Broad location is optional. CSV uses BOM, CRLF, quote escaping and apostrophe prefix for leading formula-like/control text; review exported values and do not assume this is a universal spreadsheet security guarantee.

## Integration and evidence

Treat user text as untrusted and preserve literal rendering, numeric validation and explicit local export. Selecting or entering data does not authorize external upload; any production application must establish separate consent, validation, security and retention. Do not share actual records, coordinates, filenames or personal details in screenshots/logs/issues. No new artwork/media or sound in maintenance and none in code-only artifacts.

See [integration](integration.md), [security](../SECURITY.md) and [testing](testing.md).

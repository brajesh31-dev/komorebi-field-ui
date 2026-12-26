# Security policy

Komorebi Field is a browser-native local fictional botanical journal, not a scientific/safety, ecological, plant-identification, laboratory, medical, hiking or background-alarm service. Only illustrative field models and local interactions are provided. Nonetheless inputs, local record export, scripts and hosted workflow need careful security review.

## Private reporting

Use GitHub private vulnerability reporting if enabled; otherwise contact the maintainer privately. If needed ask publicly for a private reporting channel without disclosing exploit details. Include affected exact source/route, commit or Pages run, browser/OS, minimal fictional reproducible steps, expected/observed, likely impact. No credentials, private notes, actual coordinates, identifying files, sensitive dates/records or exploit payloads in public issues. No guaranteed response deadline, bounty or certification.

## Safe testing and integration

- Use an isolated local checkout on loopback, fictional data only. Do not probe external systems.
- Treat text, dates, numeric inputs, and local records as untrusted. Maintain actual bounds, invalid state, literal text and independent production-side authorization/validation if integrated.
- Field Letters downloads CSV explicitly; retain BOM, CRLF, quote escaping and leading formula/control prefix. Review exported data; the mitigation does not guarantee universal spreadsheet safety.
- Clue Folio checklist is not species identification confidence or edibility; do not handle/consume an unknown plant based on it. Berry Wash is harmless colored-water model only, not chemical/medical/lab protocol.
- Quiet Watch is a page timer, not an alarm service; optional existing cue verification uses silent mock, no music/audio produced/played.
- Preserve notices and original art. Current local source archives contain illustrations; code-only artifacts separately reviewed exclude artwork/media. No package or workflow token, unsafe external executable asset or protected media in examples.

Existing browser and offline source-archive tests are not full online security scans or proof of full assistive technology conformance. See [privacy](docs/privacy.md), [testing](docs/testing.md), [governance](docs/governance.md).

# Accessibility acceptance

Twelve original field objects expose actual native targets, state readout and expressive scene feedback. Illustration, color, and motion supplement semantics. Existing source capabilities are described below; these are review criteria, not a new comprehensive assistive technology certification.

| Chapter | Semantic interaction and boundary |
|---|---|
| [Clover Count](../quadrat-sampler/README.md) | Native buttons, aria-pressed and reversible cell count; no species identification |
| [Bloom Letters](../phenology-calendar/README.md) | Native date selection and form, observable monthly tally; no species forecast |
| [Ridge Lines](../trail-gradient/README.md) | Native number fields and text equivalent; illustrative exaggeration, not hiking safety |
| [Leaf Archive](../specimen-cabinet/README.md) | Named drawer buttons with pressed state, native form and empty feedback |
| [Rainkeeper](../rainfall-collector/README.md) | Native numeric input, actual text totals and recorded-only mean; no weather feed |
| [Season Window](../canopy-comparator/README.md) | Range, pointer divider, left/right/center/swap; percentage of image width, not canopy measurement |
| [Quiet Watch](../observation-timer/README.md) | Native duration and buttons, actual remaining status; not background alarm |
| [Map Layers](../biome-legend/README.md) | Checkbox, text and range, visible count; zero-opacity not visible |
| [Berry Wash](../sample-dilution/README.md) | Native fields, explicit invalid results cleared, raw values; not chemical/medical protocol |
| [Clue Folio](../evidence-checklist/README.md) | Native checkbox and undo; not identification confidence or safety |
| [Trail Pack](../packing-matrix/README.md) | Native checkboxes/whole-gram inputs; overage reported, not silently removed |
| [Field Letters](../observation-export/README.md) | Native local date/time, title, note; optional broad place; explicit safe CSV export |

## Review sequence

At 930, 390 and 320 CSS pixels, verify text wraps, no horizontal overflow, usable native touch targets, visible focus and readable status. Repeat with normal and reduced-motion preferences. Navigate with Tab/Shift+Tab, Space/Enter and applicable arrow/Home/End. Check actual disabled/invalid/empty states and useful errors; verify focus after generated date/drawer/record changes. Every visual choice must change the underlying value or model. Reset/reversal must restore documented state. Test gallery search and selected preview focus, direct standalone link and frame height.

For forms check visible and native validity, value and explicit local export. For charts verify a textual equivalent; for timers use actual elapsed state and status rather than sound. Existing optional timer cue is verified through silent mock lifecycle, no sound produced or played. Manual screen-reader review still required; automated DOM assertions alone cannot certify accessibility. Report exact component/source, viewport, browser/assistive technology, input route, expected and actual state; only fictional sample data. See [testing](testing.md), [support](../SUPPORT.md).

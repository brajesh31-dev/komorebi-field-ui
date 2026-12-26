# Rainkeeper / Rainfall Collector

[Standalone component](index.html) · [Runtime](rainfall-collector.js) · [Stylesheet](rainfall-collector.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#rain`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="rainfall-collector.css">
<!-- Copy the full host markup with id="rain" from index.html. -->
<script>
document.addEventListener('komorebi-rainfall-change', event => {
  if (event.target.id !== 'rain') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="rainfall-collector.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-rainfall-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| readings | 12-element array Jan–Dec of numbers or null for missing. |
| recordedCount | Integer count of non-null readings. |
| total, mean | Number, rounded to one decimal, or null when none recorded. |

## Control behavior

### Measurement model

Twelve monthly inputs represent user-entered fictional rainfall millimetres. The sample [42,35,61,84,115,142,139,98,55,73,67,null] has 11 known months, total 911 mm and mean 82.8 mm. December blank is missing, not zero. Entering December 0 makes all 12 measured and mean 75.9 mm while leaving total 911. Entering 142 creates wettest tie June and December plus total 1053 mm. The model calculates sum over numbers only, rounded with toFixed(1); mean divides rounded sum by number of measured months, then similarly rounds. Wettest includes all tied known months; every all-zero known month ties. With no measurements, total/mean/wettest display a dash and event totals null.

A common visual tube scale uses max reading rounded up to a multiple of 50 mm, minimum 50 mm. All tube water percentages use that shared scale. Empty and zero both have zero height but different labels and data-empty values. Scale height is derived, not the original rainfall figure. This is not live weather information, a weather forecast or regional data import.

### Required structure and value validation

Preserve `#tubes`, `#inputs`, `#scale`, `#count`, `#total`, `#average`, `#wettest`, `#status`, `#speech`, `#reset`, `#clear`. The script inserts twelve visual monthly tube groups and numeric fields rain-0 to rain-11, one for each month. Inputs support numeric 0 to 5000 with step 0.1. Invalid native input updates explanatory status without altering model or emitting a new snapshot; invalid blur restores last valid value. Blank valid input stores null immediately. Reset restores the fixed sample; Clear sets all values to null. Use native input events to change existing generated values after initialization rather than manipulating tube CSS. There is no arbitrary year or months-per-year API.

### Accessible interpretation and troubleshooting

Labels include full month name and millimetres, tube text uses abbreviated month and value, and glass water is aria-hidden. Tube label indicates no reading or exact value. Totals, mean, wettest and known count remain readable without the moving liquid visual; reduced-motion styling removes tube transitions. Speech follows measured count and total or reports empty tubes. If a numeric field shows invalid entry with prior metrics, check last valid warning; blur restores. If wettest appears unchanged when another month is added, inspect actual values or tied months in order. For data consumers, null is not a number and must never be coerced to zero, while zero is a real measurement. The mean is over measured months, so it is not an annual average adjusted for missing readings. Export or persistence requires a new consumer; this event does not include timestamp, location or instrument calibration.

## Verification

The existing [component-specific browser test](../tools/test-rainfall.cjs) contains assertions for:

- Sample total/count/mean, record zero, tied wettest, invalid input restoration.
- Clear gives twelve empty tubes and unavailable total; reset, reduced-motion transition, image decode and viewport fit.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-rainfall-collector`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [rain-observer.webp](assets/rain-observer.webp).

This control is a candidate for a future original-code-only package. The baseline manifest includes the assets directory and is therefore not an approved code-only allowlist. Any distribution must explicitly exclude artwork, inspect the actual artifact, verify installation and use independent authorized artwork or suitable host adaptation. Do not infer a registry release from a reserved package name.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

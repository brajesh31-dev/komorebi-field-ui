# Ridge Lines / Trail Gradient

[Standalone component](index.html) · [Runtime](trail-gradient.js) · [Stylesheet](trail-gradient.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#ridge`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="trail-gradient.css">
<!-- Copy the full host markup with id="ridge" from index.html. -->
<script>
document.addEventListener('komorebi-gradient-change', event => {
  if (event.target.id !== 'ridge') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="trail-gradient.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-gradient-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| elevations | Five-number array A–E, metres. |
| ascent, descent | Numbers, summed positive and absolute negative differences respectively, metres. |
| grades | Four-number array, signed segment grades as percentages, unformatted. |
| distanceMetres | Number, fixed 2000 horizontal model metres. |

## Control behavior

### Elevation and slope model

Five waypoints A–E are separated by 500 horizontal metres each, total 2 km. The sample elevations [180,290,240,410,320] yield segment differences +110, −50, +170, −90 m, ascent 280 m and descent 140 m. Signed grades are +22%, −10%, +34%, −18%; the strongest absolute difference is +34%. Peak selection keeps first on ties because the algorithm updates only for a strictly greater magnitude. The profile's displayed grades round to one decimal and use plus for positive values; event grades retain the original calculation. This is not a real route measurement, surface distance, navigation result or safety judgment.

The graph adjusts its axis to rounded 100-m brackets with 50 m padding and nonnegative lower bound. It draws a filled SVG mountain from its base and profile points, guide labels and individual point marks from five stored values. Horizontal coordinate spacing is fixed while vertical scale changes depending on elevations, so visual steepness can be exaggerated. The numerical signed grades remain the correct model measure. Narrative says ridge looks steep at strongest absolute grade at least 25%; that label is fictional and should not be treated as a route recommendation.

### DOM ownership and invalid input

Keep `#elevations` container empty, `#line` polyline, `#mountain` path, `#guides` and `#points` SVG groups, `#map-desc`, `#ascent`, `#descent`, `#steep`, `#grades`, `#status`, `#speech`, `#reset`. The script inserts five inputs with IDs elev-0 through elev-4, labels waypoint name and horizontal distance, minimum zero, maximum 2000, whole metre step. Valid native input events update one model value and render immediately. Empty, out-of-range or invalid values update the validation status but retain previous profile and dispatch no new gradient snapshot; blur restores the last valid input. Reset reassigns all five default elevations and rerenders.

Use the actual number input after initialization, change its value to a valid whole metre number, and dispatch a native input event when integrating an application adapter. The model does not export adjustable waypoint count, spacing, unit conversion or arbitrary route ingestion. Event arrays are copies; editing event.detail.elevations does not affect model.

### Accessibility and troubleshooting

Native numeric entry supports keyboard and mobile input, labels use waypoint name plus metres. SVG description lists all five actual heights and the text outputs and segment list expose ascent/descent/grades independently of the graphic. Reduced-motion style removes transitions. If the profile stays unchanged while typing, check status for last valid retained. Blur restores previous valid value. If a line appears steeper after editing other heights, check auto-adjusted vertical scale and signed grade output before attributing it to altered distance. Ascent and descent are cumulative, not net elevation; for the sample, ascent minus descent equals final minus initial (140 m). The strongest grade is not exported as a separate field; derive it only using signed grades and same tie rule if needed. This control is appropriate for educational illustration, not real-world trail route planning.

## Verification

The existing [component-specific browser test](../tools/test-gradient.cjs) contains assertions for:

- Default ascent/descent/steep and edited profile coordinates.
- Invalid edit keeps last profile, blur restores, reset restores default coordinates and outputs.
- Artwork decode, viewport fit and lack of page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-trail-gradient`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [ridge-surveyor.webp](assets/ridge-surveyor.webp).

This control is a candidate for a future original-code-only package. The baseline manifest includes the assets directory and is therefore not an approved code-only allowlist. Any distribution must explicitly exclude artwork, inspect the actual artifact, verify installation and use independent authorized artwork or suitable host adaptation. Do not infer a registry release from a reserved package name.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

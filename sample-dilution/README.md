# Colour Wash / Sample Dilution

[Standalone component](index.html) · [Runtime](sample-dilution.js) · [Stylesheet](sample-dilution.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#wash`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="sample-dilution.css">
<!-- Copy the full host markup with id="wash" from index.html. -->
<script>
document.addEventListener('komorebi-mixture-change', event => {
  if (event.target.id !== 'wash') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="sample-dilution.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-mixture-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| valid | Boolean. Invalid events contain only {valid:false}. |
| startingStrength, targetStrength | Valid-only numeric percentages. |
| volume | Valid-only numeric final volume in chosen unit. |
| stockVolume, waterVolume | Valid-only numeric model volumes in chosen unit. |
| unit | Valid-only string mL or L. |

## Control behavior

### Fictional color mixture computation

The controls mix colored water stock with clear water in an ideal arithmetic model. Starting strength from 0.1 to 100 percent and target from 0 to 100 percent accept 0.1 steps. Final volume has native min0.001 max5000 and step any, then runtime normalizes to equivalent mL and enforces 1–5000 mL (0.001–5 L). Clear water cannot increase stock strength, so target greater than starting invalidates result. For valid inputs, fraction = target/starting; stock volume = final volume × fraction; clear water = final volume − stock. Default 100% stock, 20% target, 250 mL final yields 50 mL stock and 200 mL clear water. Target zero yields zero colored stock; target equal to stock gives zero clear water.

Changing unit converts current numeric volume between mL and L (divide by1000 on select L, multiply by1000 on mL), then revalidates total and strength. Decimal display rounds up to six fractional digits and uses English numeric formatting; actual event numbers are unrounded arithmetic doubles. This is an idealized color-water example only, not a recipe for laboratory, medicinal, hazardous chemical, pesticide or actual concentration measurement.

### DOM and event integration

Keep `#inputs` form with #stock, #target, #volume, #unit and #reset; `.results`, `#valid`, `#stock-out`, `#water-out`, `#final-out`, `#stock-fill`, `#water-fill`, `#final-fill`, `#bar-stock`, `#bar-water`, `#ratio-text`, `#status`, `#speech`. Numeric inputs use input events; unit uses change. Form submit prevented. Reset restores 100/20/250 mL and rerenders. Event is emitted for both valid and invalid render; invalid has no numeric fields, so check valid before reading calculations and clear any cached outputs. No exported formula, convert method or generic concentration units interface. Assign native numeric field value and send input event when adapting existing control.

### Invalid state and visual forms

Invalid renders clear numeric outputs to dash, all vessel fill heights and both bar widths to zero and show check input. A prior calculated valid result is not retained onscreen. Valid sets .results data-valid true, vessel heights matching fraction/remaining and full final, colored opacity reflects starting stock, final color uses target strength, and two bar widths show proportions. The inked story reports actual calculated stock/clear volumes. Numeric outputs, ratio text and status communicate without interpreting color opacity. Native number inputs and select use normal keyboard, touch and editing; reduced-motion mode avoids decorative transition. Keep percent and units in all displayed values and preserve valid/invalid text.

### Troubleshooting and examples

If target50 with stock40 yields dash, this is intended no-concentration-by-water rule. If volume 6 L yields invalid, it exceeds 5 L even though native maximum numeric input is 5000. Switch unit via native select change event to maintain volume rather than assigning value without conversion. Empty volume invalidates all results; reset restores defaults. At 100 stock, 50 target, 0.25 L, each volume is 0.125 L. Floating rounding may mean displayed values do not perfectly add at extreme precision; event retains numeric calculation. No actual mixing, metering or medical quantities are controlled by the component.

## Verification

The existing [component-specific browser test](../tools/test-dilution.cjs) contains assertions for:

- Default 50/200mL, convert to 0.25 L, 50% target produces two equal volumes.
- Reject greater target, accept zero target, enforce invalid final volume and reset.
- Artwork decode, viewport fit and no errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-sample-dilution`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [berry-water-mixer.webp](assets/berry-water-mixer.webp).

This control is a candidate for a future original-code-only package. The baseline manifest includes the assets directory and is therefore not an approved code-only allowlist. Any distribution must explicitly exclude artwork, inspect the actual artifact, verify installation and use independent authorized artwork or suitable host adaptation. Do not infer a registry release from a reserved package name.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

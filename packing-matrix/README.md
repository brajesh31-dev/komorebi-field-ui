# Packing Matrix / Field Bag

[Standalone component](index.html) · [Runtime](packing-matrix.js) · [Stylesheet](packing-matrix.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#pack`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="packing-matrix.css">
<!-- Copy the full host markup with id="pack" from index.html. -->
<script>
document.addEventListener('komorebi-packing-change', event => {
  if (event.target.id !== 'pack') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="packing-matrix.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-packing-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| items | Array of copied {name:string,weight:number,packed:boolean} objects. |
| budget | Number selected gram allowance. |
| totalWeight | Number sum of packed item grams. |
| remaining | Number budget minus totalWeight; negative means over budget. |
| packedCount | Number of packed items (including packed zero-weight items). |

## Control behavior

### Weight and selected allowance

Seven fixed sample items: Water bottle 700g packed, Rain cape 260g packed, Field notebook 180g packed, Binoculars 520g unpacked, Lunch pouch 430g unpacked, Map 55g packed, Camera 640g unpacked. Default budget 3000g, total packed 1195g, remaining1805g and four packed items. Checking binoculars gives1715g; changing water bottle to1000g gives2015g. At budget2000g remaining -15g, over budget. The interface formats remaining as Over by 15 g, while event remains signed. Total weight sums only packed items and count is independent of weight. Weight editing for unpacked item retains its grams for future selection. Limits on each weight and budget are whole grams 0–30000; aggregate can exceed budget or 30000 because budget is a comparison, not a hard cap or carry safety guarantee. Zero budget with zero total is within budget; zero budget with positive total is over budget and fill100%.

### Host input structure

Preserve empty `#items`, `#budget` native number, `#weight`, `#remaining`, `#fill`, `.bag`, `#state`, `#count`, `#status`, `#speech`, `#reset`. Script dynamically generates native checkbox and numeric field per row, each labelled Pack Water bottle or Water bottle weight in grams and equivalent for other fixed names. Checkbox changes are native change; numeric input events validate. Invalid/empty edits report last valid retained, leave model untouched and no event render; blur restores last valid numeric value. Reset returns sample weights, selected boxes and budget. Programmatic native value assignment plus appropriate event triggers same logic. There is no custom item add/remove or units API. Names fixed and no inventory tracking or external integration occurs.

### Bag visualization and accessibility

Each row data-packed reflects checkbox state; bag data-over indicates negative remaining. Fill height equals min100,total/budget×100 except zero-budget special branch, so does not indicate degree of overage beyond saturation. Text state OVER BUDGET or WITHIN BUDGET, count, weight, remaining and story convey actual decision without seeing fill. English thousands separators make amounts clear and native range of allowed grams is independently validated. Number fields, checkboxes and reset support keyboard; reduced-motion CSS avoids transitions but keeps values. Preserve label names and over/within text when applying a different host design.

### Troubleshooting and limits

If adding a packed item doesn't change weight, check whether its current field is zero. If editing unpacked camera weight doesn't change total, this is mathematically expected until packed. If fill remains full for different overweight totals, it's capped; inspect numeric overage. Budget is arbitrary planner input, not a recommendation or ergonomic limit; equipment weight can be user measured but this component doesn't weigh it. No live outdoor route planning, safety assessment or physical packing is executed. Compare event.remaining against zero directly, not string-parsing the formatted output. Reload resets all local data; use application-owned data storage only if building a new confirmed integration.

## Verification

The existing [component-specific browser test](../tools/test-packing.cjs) contains assertions for:

- Initial 1195g and 1805g remaining, add binoculars and modify water weight.
- Over budget by 15g, invalid input retains last valid and restores on blur, reset.
- Art decode, viewport fit, no page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-packing-matrix`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [expedition-organizer.webp](assets/expedition-organizer.webp).

This control is a candidate for a future original-code-only package. The baseline manifest includes the assets directory and is therefore not an approved code-only allowlist. Any distribution must explicitly exclude artwork, inspect the actual artifact, verify installation and use independent authorized artwork or suitable host adaptation. Do not infer a registry release from a reserved package name.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

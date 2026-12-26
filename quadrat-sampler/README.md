# Clover Count / Quadrat Sampler

[Standalone component](index.html) · [Runtime](quadrat-sampler.js) · [Stylesheet](quadrat-sampler.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#quadrat`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="quadrat-sampler.css">
<!-- Copy the full host markup with id="quadrat" from index.html. -->
<script>
document.addEventListener('komorebi-cover-change', event => {
  if (event.target.id !== 'quadrat') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="quadrat-sampler.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-cover-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| count | Integer 0–25 marked squares. |
| percentage | Integer equal to count × 4. |
| marked | Sorted ascending array of zero-based marked square indexes. |

## Control behavior

### Equal square model

The equal-area quadrat is a simplified fictional coverage count, not a vegetation area segmentation or precise scientific field measurement. Twenty-five buttons represent five rows A–E and five columns 1–5. Index zero is A1, index 4 A5, index 5 B1 and index 24 E5. Each selected square contributes four percentage points regardless of how much actual plant cover a physical square might contain. A1 and B1 together produce 8%, not 40% or an estimated species classification. The runtime's Set holds selected indices; it sorts the copied array for each observation event.

### Marking, undo and reset

Start with an empty set. Clicking or pressing Space/Enter on any square toggles that square, saving a snapshot first. Clear saves one history snapshot and removes every selection. Undo restores the most recent mark set, including recovery after Clear. Undo has no corresponding redo; history is memory-only and grows with each meaningful toggle/clear. Clear disables at zero marked and Undo disables when history is empty. Neither removes field records on a server, and reload resets the local model. There is no exported API for supplying a differently sized quadrat, species or geometry.

The shipped main includes `#grid` as empty dynamic container, `#percent` as labeled output, `#count`, `#fill`, `#undo`, `#clear`, `#speech`. The script inserts 25 native button nodes with labels Square A1 through Square E5 and original code-native leaf SVG. Do not prebuild those cells or override the button count. A host can trigger existing controls, e.g. root.querySelector('[aria-label="Square B1"]').click(), after initialization, rather than editing leaf markup. The change event fires after initialization, toggles, clear and undo.

### Field-frame motion and accessible state

Each cell's aria-pressed and CSS presentation reflect membership in the marked set, while the ruler fill width equals percentage. The count indicates number of marked squares. Speech distinguishes empty, full and partial states, including percentage for partial estimates. Button labels expose the stable row/column names; the decorative SVG is hidden from assistive technology. Keep native Tab order and key activation instead of attaching custom pointer-only painting. Reduced-motion styling suppresses cell/ruler transitions but preserves state and percentage. The state is readable without seeing the illustration.

### Troubleshooting and scientific boundaries

If percentage remains zero despite a leaf graphic, check aria-pressed rather than leaf visibility: all 25 buttons have leaf SVG as part of their markup. If undo returns eight percent after Clear, that is expected recovery of two previous marks. If a host needs a direct numeric estimate, use event percentage rather than reading CSS width. For actual field surveys, establish representative sampling, area or cover methodology and independent plant identification; this demonstration simply counts marks. Do not collect exact sensitive locations or identify species from the accompanying illustration.

## Verification

The existing [component-specific browser test](../tools/test-quadrat.cjs) contains assertions for:

- 25 cells, initial 0%, keyboard activation, 4/8% values, Clear/Undo restoration and speech.
- Art decoding, viewport fit, reduced-motion transition and absence of page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-quadrat-sampler`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [woodland-survey.webp](assets/woodland-survey.webp).

This control is a candidate for a future original-code-only package. The baseline manifest includes the assets directory and is therefore not an approved code-only allowlist. Any distribution must explicitly exclude artwork, inspect the actual artifact, verify installation and use independent authorized artwork or suitable host adaptation. Do not infer a registry release from a reserved package name.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

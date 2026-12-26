# Evidence Checklist / Field Clues

[Standalone component](index.html) · [Runtime](evidence-checklist.js) · [Stylesheet](evidence-checklist.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#clues`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="evidence-checklist.css">
<!-- Copy the full host markup with id="clues" from index.html. -->
<script>
document.addEventListener('komorebi-evidence-change', event => {
  if (event.target.id !== 'clues') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="evidence-checklist.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-evidence-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| checked | Array of checked item titles in fixed checklist order. |
| count, total | Number of selected items and fixed total 6. |
| completeness | Integer Math.round(count / 6 × 100). |

## Control behavior

### Completeness versus certainty

Six evidence categories are Date and time, Context and habitat, Overall appearance, Detail photograph or sketch, Reproductive features, and Uncertainty note. The list prompts documentation, not verification. It explicitly asks for broad context instead of sensitive exact location and uncertainty wherever features are not visible. Check boxes only after personally recording corresponding material elsewhere; this control stores no actual photo, timestamp, evidence text, species ID or confidence score. One marked category yields 17% due to Math.round, five 83%, six 100%. Full completeness never means successful identification, reliability, scientific approval, or guaranteed observation quality.

Each native checkbox change saves previous selected index set then applies checked membership. Clear/reset also stores previous state before clearing all items. Undo restores last mark set; undo after reset restores all checked categories if they were previously full. There is no redo stack, durable evidence record or arbitrary checklist configuration. History and checked set live in current page only and reload resets.

### Host and actual integration

Retain empty `#cards`, `#seal`, `#percent`, `#complete`, `#status`, `#speech`, `#undo`, `#reset`. Script inserts six label cards, each with native checkbox, visible title, description, and aria-hidden decorative tick. The checkbox aria-label is exactly each fixed title. Do not pre-populate cards. Use native checkbox change event by normal activation; programmatically set checked and dispatch change if adapting host. The internal Set determines render and checked property, not the label's decorative data-done. Each event dispatches the selected titles ordered by fixed item order, not choice order, numeric count/total/completeness. No item IDs or notes in event, because source has six fixed labels.

### Visual state and inclusive use

Every label's data-done true/false and native checked state update together. Seal data-full becomes true only at all six. Count text and status clearly state remaining categories or all documented while identity unverified. The story's full state says complete notebook, not a certain name. Native checkbox Tab and Space work, cards use normal label activation and tick decoration is hidden from assistive tech. Undo disabled with no snapshots; Reset disabled when none checked. Reduced-motion styling preserves checkbox state and text. Keep uncertainty wording visible, rather than presenting a progress ring alone.

### Troubleshooting

If check mark graphic appears on a card not selected, read native checkbox and label state rather than icon element's existence. If reset is disabled, zero selected is already reset. Undo stack may still be nonempty even when all boxes clear; use Undo to recover prior marks. Repeated toggling affects snapshots, not actual evidence. A consumer should show checklist completion only and not translate completeness into identification confidence. Marking Detail photograph or sketch is a local claim by user; no upload or image analysis is invoked. If adapting the model for actual records, create a separately validated record structure and protect sensitive location and photographs rather than deriving them from these labels.

## Verification

The existing [component-specific browser test](../tools/test-evidence.cjs) contains assertions for:

- Six boxes, 0/17/100% progression, full status still unverified.
- Reset to zero, undo all six, undo prior checkbox to 83%, complete count and reselect.
- Art decode, viewport fit and page error checks.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-evidence-checklist`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [leaf-investigator.webp](assets/leaf-investigator.webp).

This control is a candidate for a future original-code-only package. The baseline manifest includes the assets directory and is therefore not an approved code-only allowlist. Any distribution must explicitly exclude artwork, inspect the actual artifact, verify installation and use independent authorized artwork or suitable host adaptation. Do not infer a registry release from a reserved package name.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

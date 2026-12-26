# Season Window / Canopy Comparator

[Standalone component](index.html) · [Runtime](canopy-comparator.js) · [Stylesheet](canopy-comparator.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#canopy`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="canopy-comparator.css">
<!-- Copy the full host markup with id="canopy" from index.html. -->
<script>
document.addEventListener('komorebi-canopy-change', event => {
  if (event.target.id !== 'canopy') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="canopy-comparator.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-canopy-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| left, right | Season names Summer or Autumn, assigned to image sides. |
| leftReveal, rightReveal | Integer image reveal percentages, complementary and summing to 100. |

## Control behavior

### Image comparison model

Two matching fictional illustrated scenes show the same ranger, split tree, stream and bridge in leafy summer and more open autumn. Initial left Summer, right Autumn, reveal 50/50. The percentages indicate widths of revealed images, not density of foliage, canopy cover or any scientific measurement. Both pictures remain registered full-size and CSS clipping reveals one side at the divider. A user moving to 75 sees 75% of current left image and 25% of right.

Pointer drag computes position from current scene bounding rectangle and pointer x, clamps 0–100 and rounds whole percent. It captures the active pointer id on primary pointer button, ignores unrelated pointer movements and clears drag on up, cancel or lost capture. Range input provides independent keyboard method. Show left sets pos 100, Show right sets 0, center/reset sets 50 while preserving side assignment. Swap swaps season assignment and retains position. Thus after swapping, 75% refers to Autumn rather than Summer. Boundary state data-edge is right at pos100 (divider at right), left at 0, and middle otherwise. Don't read it as the name of the visible image.

### Host and event contract

Keep `#scene` container, `#position` range min0/max100/step1, `#left-image`, `#right-image`, `#left-label`, `#right-label`, `#position-label`, `#summary`, `#speech`, `#left-only`, `#right-only`, `#reset`, `#swap`. The runtime hardcodes paths for assets/summer-canopy.webp and assets/autumn-canopy.webp and assigns matching descriptive alternative text to both. It mutates `--pos` on the scene and range value, exact summary and speech together. There is no exported configurable image pair argument or resize observer API, nor external photographs ingestion. Programmatically triggering native input on the shipped range sets a reveal; directly editing the clip property will not update other state or event.

### Keyboard and accessible interpretation

The range aria-valuetext conveys season and exact visible percentages for both pictures. Native range arrow/Home/End and actual quick-action buttons offer functionality independent of pointer dragging. Image alt texts describe season and shared landmarks, accounting for swap. Speech at 0 or 100 names the only visible season, in the mixed state notes common path and different light. The summary always presents exact reveal as text. Keep image layers fixed and preserve the native range when adapting layout; this baseline isn't a generic accessible drag controller. Reduced motion does not change calculation; user controls still move the divider by actual progress.

### Troubleshooting

If clicking Show left moves divider to right edge, that is expected full left reveal. If Reset does not restore Summer on the left after Swap, reset recenters only; swap back explicitly. Unequal aspect ratio or asset cropping can misalign matching landmarks, so retain original image dimensions and CSS composition. A missing image path can leave a blank comparison even though percentages are mathematically correct. A zero-width hidden scene cannot supply a meaningful pointer coordinate; show the control before interacting. Do not use the illustrated comparison to infer deforestation, a real monitoring result, or quantitative tree cover.

## Verification

The existing [component-specific browser test](../tools/test-canopy.cjs) contains assertions for:

- Both artwork images decode, 50% initial, keyboard step to 51, left/right boundaries.
- Swap replaces correct source, reset center, pointer drag approximately 75% and matching summary.
- Viewport fit and no page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-canopy-comparator`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [autumn-canopy.webp](assets/autumn-canopy.webp), [summer-canopy.webp](assets/summer-canopy.webp).

Canopy Comparator remains source-gallery-only: its runtime hardcodes the two artwork paths and switches their image sources during interaction. No separate public code-only package for this control is prepared or claimed. Preserve the existing illustrated gallery without inferring artwork redistribution rights.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

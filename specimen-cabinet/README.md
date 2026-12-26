# Leaf Archive / Specimen Cabinet

[Standalone component](index.html) · [Runtime](specimen-cabinet.js) · [Stylesheet](specimen-cabinet.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#archive`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="specimen-cabinet.css">
<!-- Copy the full host markup with id="archive" from index.html. -->
<script>
document.addEventListener('komorebi-specimen-change', event => {
  if (event.target.id !== 'archive') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="specimen-cabinet.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-specimen-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| records | Array of copied record objects {id:number,name:string,family:string,status:string}. |
| selected | Copied selected record object, or null when no displayed record. |

## Control behavior

### Local archival semantics

The initial archive has four fictional labels: Woodland violet, Clover sample, Fern frond and Wild cherry leaf. Names, family and filing status are user-provided metadata; this is not taxonomy software or a species identifier. The record id counter begins at 5. Initially selected record is id 1, provided it is visible. Query searches only name using trimmed lowercase substring matching. Family filter is rebuilt on every render from distinct family text and sorted with English base sensitivity; exact family values remain filter keys. If the previous family no longer exists, it falls back to All. Status filter matches Filed or Pending (or All). Name sort uses localeCompare English base sensitivity; newest sort uses descending id. Search, family, status and sort change visible results but not the stored records.

When selection is absent from the filtered results, the first visible record is selected or null when empty. Clicking a drawer selects its actual record and focuses the newly rebuilt corresponding button. Add requires nonempty trimmed name and family, uses chosen status, assigns next id, clears filters/query so new record can be seen, clears entry fields, and focuses name. Remove deletes the selected id, chooses first visible after recomputation and focuses query. There is no undo, persistence or server record deletion. Reload restores initial sample.

### Host and state wiring

Preserve `#family-filter`, `#query`, `#status-filter`, `#sort`, `#drawers`, `#total`, `#empty`, `#record-id`, `#detail-name`, `#detail-family`, `#detail-status`, `#remove`, `#speech`, `#form`, `#name`, `#family` and `#status`. The original form limits name and family to 70 and 50 characters and status options Pending/Filed. The family select and drawer list are dynamic; do not supply handcrafted drawers. Custom validity rejects whitespace-only name/family and clears on input. Native submit changes local model, not a navigation request.

Every render emits the complete record array and currently selected copy, even filter and sort operations. The event does not include filter strings or current sorting strategy; consumers needing that information must separately read the native controls. No public create/read/update/delete functions exist. Adding a record is supported; editing an existing metadata field is not provided by this baseline.

### Visual/accessibility and troubleshooting

Labelled native drawer buttons have aria-pressed and aria-label with name and status. The handle is decorative; record details appear as text and record id is padded to three digits (does not truncate larger ids). Empty state gives explicit no matching specimens and disables Remove. Use keyboard search/select and native activation; reduced-motion CSS suppresses drawer transitions. The fixed illustration is not an image of the selected specimen. If duplicate names are visible, use record id rather than name as identity. If filtering loses current selection, this is designed fallback; clearing the filter does not necessarily restore an earlier selected record. If all records with a family are deleted, the family filter reverts to All. Never treat this illustrative family label or generated leaf artwork as verification of a real specimen.

## Verification

The existing [component-specific browser test](../tools/test-cabinet.cjs) contains assertions for:

- Four initial drawers, select Fern, search/filter and no matching records.
- Add Moss clipping, verify selection and newest order, delete, reduced-motion drawer transition and viewport fit.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-specimen-cabinet`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [specimen-curator.webp](assets/specimen-curator.webp).

This control is a candidate for a future original-code-only package. The baseline manifest includes the assets directory and is therefore not an approved code-only allowlist. Any distribution must explicitly exclude artwork, inspect the actual artifact, verify installation and use independent authorized artwork or suitable host adaptation. Do not infer a registry release from a reserved package name.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

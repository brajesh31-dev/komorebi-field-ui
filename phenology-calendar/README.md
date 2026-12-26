# Bloom Letters / Phenology Calendar

[Standalone component](index.html) · [Runtime](phenology-calendar.js) · [Stylesheet](phenology-calendar.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#phenology`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="phenology-calendar.css">
<!-- Copy the full host markup with id="phenology" from index.html. -->
<script>
document.addEventListener('komorebi-phenology-change', event => {
  if (event.target.id !== 'phenology') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="phenology-calendar.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-phenology-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| selectedDate | String YYYY-MM-DD, UTC calendar date label. |
| records | Array of shallow-copied {id:number,date:string,plant:string,stage:string} objects, all records not just filtered rows. |

## Control behavior

### Calendar and records

The initial page shows March 2026, selected day 12. Local sample records are Woodland violet Bloom on March 12, Wild cherry Bud on March 15 and Woodland violet Fruit on April 3. The month grid is Monday-first; the code computes leading blanks from UTC day of week and actual month length from UTC Date. Navigating month boundaries retains selected day where possible and clamps to the final day of shorter months, including leap-year dates. UTC formatting avoids local day shifts for date-only labels. Nothing attempts to predict phenology, derive real weather, or determine today's date; the example starts at its fixed seed.

Filter All/Bud/Bloom/Fruit changes markers, day accessible record counts, matching list and displayed monthly count, not the full records array. Each visible day shows at most three stage glyphs with a plus sign for additional records: Bud ●, Bloom ✿ and Fruit ◆. Multiple records on the same date remain separate. The field journal accepts a nonempty trimmed name plus selected stage, assigns increasing local numeric ID, and appends to selected date. Removing a row deletes its ID from the in-memory records.

### Markup, focus and integration

Retain `#month`, `#date-label`, `#prev`, `#next`, empty `#days`, native `#form`, required `#plant` (demo length cap 60), `#stage`, `#filter`, `#count`, `#observations`, `#speech`. Initial stage in HTML is Bloom, filter All observations. Do not create day buttons manually: every render reconstructs the grid and selected record list. The actual day button event restores focus to the rebuilt selected button; removal focuses plant input; successful add clears plant and focuses it. Trim-empty submission sets native custom validity and reports it; typing again clears that state. A valid name submitted under a stage filter that excludes its stage can remain invisible until filter is changed: the event still contains that record.

Navigate with Tab and native activation of previous/next/day buttons; not an ARIA grid with arrow-key roving focus. The day labels include full date plus matching observation count. Decorative marks and blank cells are aria-hidden; list and numerical report convey the records. Reduced-motion styling suppresses decorative motion while actual date and list update. Speech refers to count within the filtered month.

### Troubleshooting and limitations

A day with no marks can still have records outside active filter. Removing a record while viewing a filtered list removes only the selected record from the entire collection. Month navigation won't reset the sample selection or items; reload resets all because no persistence exists. The selectedDate is a date-only label, not an event timestamp, and the model doesn't store timezone or location. The custom event always provides copies of all records, so a host that intends to reproduce filtered UI must separately read filter state. There are no public programmatic date/record methods; use existing native controls or design a supported adapter. Names are user-provided observations, not verified biological identifications.

## Verification

The existing [component-specific browser test](../tools/test-phenology.cjs) contains assertions for:

- March day count and initial sample; add/remove, stage filter and April/February navigation.
- April 30 and February 28 dates, visible specimen glyph and image decode; no horizontal overflow or page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-phenology-calendar`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [season-keeper.webp](assets/season-keeper.webp).

This control is a candidate for a future original-code-only package. The baseline manifest includes the assets directory and is therefore not an approved code-only allowlist. Any distribution must explicitly exclude artwork, inspect the actual artifact, verify installation and use independent authorized artwork or suitable host adaptation. Do not infer a registry release from a reserved package name.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

# Evening Notebook / Observation Export

[Standalone component](index.html) · [Runtime](observation-export.js) · [Stylesheet](observation-export.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#letters`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="observation-export.css">
<!-- Copy the full host markup with id="letters" from index.html. -->
<script>
document.addEventListener('komorebi-observation-change', event => {
  if (event.target.id !== 'letters') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="observation-export.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-observation-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| count | Number of current saved observations. |
| records | Array of copied {id:number,time:string,subject:string,place:string,notes:string} objects in list order. |

## Control behavior

### Local notebook and state model

The notebook starts empty. The form takes native local date/time, required title, optional broad location, required notes. Date/time must exist and Date.parse return finite. The stored value is the original local datetime string, not timezone-converted or a global UTC timestamp; list replaces T with space and marks local. Title/location/notes are trimmed. The original markup caps title and location at100 characters and notes at1000. IDs assigned incrementally from1. Submit adds an in-memory record, clears text fields except date/time, reports filed and restores focus to subject. Missing or invalid entries give form status rather than adding an empty note. No data persistence, account, network submission or external location validation is provided.

Remove stores a record with original index on removed stack, deletes it from current records and focuses Undo. Undo restores last removed item at original index or end if list is shorter. New records can be added between removals/undo; IDs stay unique and there is no redo. Export disabled when no records, Undo disabled when history empty. Count and current list are rendered after changes; event exposes all current records including note contents. It does not include removed records or file-download completion. Treat this event as potentially private user-supplied content and never send it to analytics or share by default. Broad location is optional; don't supply exact sensitive wildlife locations or other personal details.

### Required host elements

Keep `#form` with #time, #subject, #place, #notes, `#form-status`, empty `#entries`, `.archive`, `#count`, `#status`, `#export`, `#undo`, `#speech`. Runtime creates article for each record with text nodes for title/time/place/note and unique accessible remove label containing title and id. This is not a custom element with addRecord or export methods. Submit native form to add after filling; click provided controls to remove/export/undo. Directly changing displayed article content does not change data or CSV. The root emits event at initial render, adds, removes, and undo; export request changes status only.

### CSV format and safety boundaries

The browser creates CSV with UTF-8 BOM, headers local_datetime,title,broad_location,notes, quoted fields, quote characters doubled, CRLF row separators and final CRLF. Notes may preserve embedded newlines. Values beginning with formula-like = + @ - after optional whitespace/control characters, or beginning with tab/CR/LF, receive an apostrophe prefix before quoting. This mitigates a common spreadsheet formula-injection risk but isn't a universal guarantee across importers. A title =1+1 becomes '=1+1 in CSV; visible record still contains original title. Export excludes internal id and uncertainty data not present in form. The Blob has text/csv;charset=utf-8, suggested filename komorebi-field-notes.csv; temporary link in document.body is clicked and URL revoked after one second. Status reports exported count but does not prove a file reached disk. Browser download settings and explicit user review determine what is saved/shared. Never automatically upload notes.

### Accessibility and troubleshooting

Native required datetime-local and inputs/textarea are keyboard and touch accessible; list content uses text rather than injecting markup. Empty location shows Location not specified in UI, empty CSV cell on file. Archive data-has and speech/count follow actual count, with singular/plural. If Download is disabled, add a valid observation; unfiled form contents are not included. If CSV opens with formula prefix or quotes, these are deliberate encoding/security measures, not lost notes. Import date/time column as text when preservation matters, as spreadsheet tools may reinterpret local dates. Undo restores only removed entries in current page; reload loses notebook. No scientific data validation, cloud backup or export transmission is claimed.

## Verification

The existing [component-specific browser test](../tools/test-export.cjs) contains assertions for:

- Empty export disabled, add two notes, remove and undo restores both.
- Suggested filename and exact CSV bytes including BOM, formula escape, quote-doubling, embedded newline and CRLF.
- Image decode, viewport fit and no page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-observation-export`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [twilight-archivist.webp](assets/twilight-archivist.webp).

This control is a candidate for a future original-code-only package. The baseline manifest includes the assets directory and is therefore not an approved code-only allowlist. Any distribution must explicitly exclude artwork, inspect the actual artifact, verify installation and use independent authorized artwork or suitable host adaptation. Do not infer a registry release from a reserved package name.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

# Tracing Sheets / Biome Legend

[Standalone component](index.html) · [Runtime](biome-legend.js) · [Stylesheet](biome-legend.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#biome`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="biome-legend.css">
<!-- Copy the full host markup with id="biome" from index.html. -->
<script>
document.addEventListener('komorebi-biome-change', event => {
  if (event.target.id !== 'biome') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="biome-legend.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-biome-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| layers | Array of three copied objects {id:string,name:string,opacity:number,show:boolean,color:string}. |

## Control behavior

### Map-layer ownership

Three fictional SVG tracing layers are fixed: forest Woodland 85% green, meadow Meadow 70% ochre, water Stream and pond 100% blue. Each has independent visible checkbox, editable legend label and range opacity with step 5 from 0 to 100 percent. The underlying SVG layer group IDs layer-forest/meadow/water correspond to the three predefined ids. The map is an illustrated example, not geographic data or an arbitrary GIS layer engine. Each legend label is trimmed when saved into layer model; blank stored string renders fallback Unnamed forest/meadow/water. The input retains raw text until reset; event name reports the trimmed string and may therefore be empty.

Visibility and opacity are independent. Toggling Show off sets group opacity 0 and visibility hidden but does not clear saved opacity; toggling back restores the saved opacity. A shown layer at zero opacity retains visibility visible yet does not count as visible tracing sheet or include legend entry. The legend includes only show true plus opacity >0, uses color swatch with actual opacity and text label at percentage. Changing label or slider while hidden still changes local layer model; re-enabling it uses latest saved settings. Restore defaults resets show, names and opacity for all three.

### Host structure and actual API

Preserve empty `#layers` container, prebuilt group #layer-forest, #layer-meadow, #layer-water, `#map-legend`, `#visible-count`, `#status`, `#speech`, `#map-desc`, `#reset`. The runtime generates one section per layer with data-id and native checkbox, text input maxlength40, numeric range and output. aria-labels use id rather than editable label: Show forest layer, forest legend label and forest opacity for the example. Programmatic adapter can select the generated input by aria-label and use native input/change as appropriate; checkbox listens to change, label and opacity to input. The event holds copied layer objects each render, not the calculated count, and exposes fixed color values without a user-editable color interface. There are no methods to add/remove/reorder arbitrary layers or persist them.

### Accessibility and visual interpretation

Legend text and descriptive SVG text explain layer name, hidden state or opacity; swatch marked aria-hidden. Native checkbox, edit field and range support keyboard and touch. Output next to opacity and current visible sheet count communicate values without reliance on overlay color. Speech indicates zero or number of visible tracing sheets; text remains accurate with reduced motion. Keep SVG groups and their identifiers as stable backing state while adapting design, rather than using legend text as state.

### Troubleshooting

A checked layer may remain invisible at opacity zero; increase slider instead of toggling repeatedly. A hidden layer may have opacity100 in event but not rendered; both show and opacity are required to infer active legend. If a label field is empty, fallback differs from event name intentionally; derive display name with the same fallback only when needed. SVG layer opacity affects display compositing, not the underlying dataset, and the surface is fictional. If controls or legend duplicate, look for repeated script loading or incorrect host containers. Restore defaults synchronizes labels, show and slider position. This is a teaching/control demonstration; not real land-use analysis, overlay projection or actual canopy measurement.

## Verification

The existing [component-specific browser test](../tools/test-biome.cjs) contains assertions for:

- Initial three layers, rename forest, keyboard opacity zero excludes legend.
- Restore nonzero opacity, hide/show independently, reset to Woodland 85% and three legend entries.
- Image decode, no horizontal overflow and no page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-biome-legend`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [woodland-cartographer.webp](assets/woodland-cartographer.webp).

This control is a candidate for a future original-code-only package. The baseline manifest includes the assets directory and is therefore not an approved code-only allowlist. Any distribution must explicitly exclude artwork, inspect the actual artifact, verify installation and use independent authorized artwork or suitable host adaptation. Do not infer a registry release from a reserved package name.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

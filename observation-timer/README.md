# Observation Timer / Field Watch

[Standalone component](index.html) · [Runtime](observation-timer.js) · [Stylesheet](observation-timer.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#watch`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="observation-timer.css">
<!-- Copy the full host markup with id="watch" from index.html. -->
<script>
document.addEventListener('komorebi-timer-change', event => {
  if (event.target.id !== 'watch') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="observation-timer.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`komorebi-timer-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| state | String ready, running, paused or done. |
| durationMs | Number total milliseconds from accepted duration. |
| remainingMs | Number rounded remaining milliseconds. |

## Control behavior

### Countdown model and allowed state

The example starts ready at 60 seconds. Native numeric duration accepts whole seconds between 1 and 3600, inclusive. Presets 15, 30, 60 and 120 seconds update the field and reset. Start from ready or done reads an accepted duration, sets the monotonic performance.now deadline plus remaining duration, then ticks using requestAnimationFrame. Resume from paused retains previous remaining time. Pause cancels scheduled frame, computes remaining against deadline, and chooses paused unless already elapsed, when it becomes done. Completion sets done, remaining zero, updates watch and sends notification. Reset cancels scheduled frame, returns ready and rereads accepted duration; invalid duration resets the field to last accepted total. Duration input and preset controls disabled during running or paused, with ready/done accepting new values. Invalid entries are reported and on blur reverted.

The deadline avoids additive frame-count drift, but frame delivery may be throttled when a tab is inactive. There is no visibility pause handler, background service, wake alarm, notification scheduling or guarantee at exact wall-clock time. Returning after throttling can show completion on next scheduled frame. This is a short local observation timer, not a medical monitoring or guaranteed reminder service.

### Markup, events and local cue boundary

Preserve `#remaining`, `#ticks` SVG group initially empty, `#arc`, `#hand`, `.station`, `#state`, `#duration`, preset buttons with data-seconds values 15/30/60/120, `#start`, `#pause`, `#reset`, `#sound`, `#speech`, `#status`. Script inserts 60 tick marks once. Display seconds uses Math.ceil of remaining milliseconds, formatted MM:SS. Arc stroke-dashoffset and hand rotation track elapsed fraction. The station data-state uses exact state values, while text state is uppercase. Initial render alone doesn't dispatch a timer event. Notify dispatches on start/resume, pause/done, reset, and invalid duration messages. It does not dispatch per frame; remainingMs is rounded and may not exactly match formatted seconds. For a live counter observe the native output instead of assuming continuous events.

The existing optional cue is off by default. It is gated by the checkbox and existing running audio context; completion is not dependent on audio. The code-only documentation does not create, reproduce or play audio. Existing browser test has a silent cue mock accounting for constructor and start/stop calls without actual sound generation. The optional cue behavior is documented only as existing functionality.

### Keyboard, visuals and troubleshooting

Native number input and buttons work with keyboard, touch and normal editing; aria label identifies time remaining. Status reports state transitions independently of the decorative watch rotation. Speech differs for ready, running, paused and done. Reduced-motion CSS disables watch-arc transition while numeric state is preserved. Start button becomes Resume watch in paused and Start again in done; Pause disabled unless running. If duration appears disabled while paused, Reset returns to ready and permits edits. If clicking Start after completion uses previous duration, that is intended repeat. If time appears frozen in a hidden tab, return to foreground; the monotonic deadline recalculates. When testing without audio, leave sound unchecked or use the repository's explicit silent mock. Do not run a real sound path in a documentation verification. No public setDuration or start method is exported; native host actions own timing.

## Verification

The existing [component-specific browser test](../tools/test-timer.cjs) contains assertions for:

- Initial minute, presets, start/pause/resume/reset and elapsed completion.
- Silent cue mock verifies default-off and opt-in invocation without actual sound playback.
- Reduced-motion arc transition, illustration decode, viewport fit and absence of errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world measurement, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/komorebi-observation-timer`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [quiet-birdwatcher.webp](assets/quiet-birdwatcher.webp).

This control is a candidate for a future original-code-only package. The baseline manifest includes the assets directory and is therefore not an approved code-only allowlist. Any distribution must explicitly exclude artwork, inspect the actual artifact, verify installation and use independent authorized artwork or suitable host adaptation. Do not infer a registry release from a reserved package name.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.

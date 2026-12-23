# Clover Count (quadrat sampler)
An original illustrated woodland anime field-note component. Mark presence in an equal 5 × 5 quadrat; each marked square adds exactly four percentage points to the simplified coverage estimate. The specimen frame, record and character speech update together. Click or use Tab and Space/Enter to toggle cells; undo restores the previous mark set (including a clear). All operations run locally and never identify a plant or claim a precise real-world cover measurement.

## Local usage
Open index.html from a static server. The package name is reserved, not published on npm. Run `npm pack ./quadrat-sampler` in the collection root and install the resulting archive. No runtime dependencies, tracking or calls to external sites. Original generated WebP illustration: `assets/woodland-survey.webp`. The bubbling `komorebi-cover-change` event contains the count, percentage and zero-indexed marked squares. Reduced-motion mode disables leaf and ruler transitions.

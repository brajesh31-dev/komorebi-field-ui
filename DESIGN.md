# Komorebi Field design

The fictional expedition is a printed botanical manga anthology rather than a dashboard. Original watercolor-anime naturalists use physical field objects in chapter illustrations; functional controls echo those objects: wooden quadrats and drawers, pressed-flower diary pages, fold-out contour maps, collecting tubes, pocket watches, paper checklists, canvas packs and tied notes. Each actual value drives its connected visual state and character speech. The warm paper, sage, terracotta and washed-blue palette is distinct from Hushgrid's inked courier story.

![Field journey cover](art/field-journey-cover.webp)

## Visual grammar

Warm paper is the substrate, darker ink and editorial typography establish reading order, sage and washed blue suggest woodland/water, and terracotta highlights actual decisions. Do not communicate state using color alone. Native values, counts, labels, text results and invalid feedback must convey the same information as artwork. A scene and a physical mechanism complement the real interaction. A sample data value is not a measurement of the real environment.

| Chapter | Physical metaphor | State source |
|---|---|---|
| Clover Count | Wooden equal-area sample grid | 25 toggled cells and previous state |
| Bloom Letters | Seasonal pressed-flower diary | Actual selected date and observation records |
| Ridge Lines | Fold-out survey profile | Five editable elevation values and signed grade |
| Leaf Archive | Labelled drawers | Actual filtered/sorted local records |
| Rainkeeper | Glass collecting tubes | Twelve entered readings, recorded-only aggregate |
| Season Window | Matched seasonal illustration reveal | Native range percentage of image width |
| Quiet Watch | Pocket watch and progress arc | Monotonic local remaining time |
| Map Layers | Tracing sheets over SVG map | Independent visibility, name and opacity |
| Berry Wash | Measuring glasses | Harmless illustrated colored-water numbers |
| Clue Folio | Six notebook evidence marks | Actual selected items and reversible history |
| Trail Pack | Canvas rucksack | Selected gear weights, budget and signed overage |
| Field Letters | Ribbon-bound field notes | Actual local records, explicit exported CSV |

Each scene has dedicated original generated WebP, with two registered image states for Season Window. The source and visual design are preserved; held Canopy Comparator remains source-only because its runtime uses those specific scene images. The proposed eleven original-code candidates exclude artwork/media. Current maintenance adds no component, artwork, or audio. Existing Quiet Watch optional cue is untouched and tested silently.

Accessibility and responsive layout require actual native inputs, keyboard and pointer interaction, focus, invalid/empty state and reduced motion. The real model changes only for valid local input; invalid numbers do not show fake results. Review exact source behavior rather than assuming all components share an API. No plant identification, real ecological mapping, weather, trail safety or scientific guidance. See [motion](docs/motion.md), [accessibility](docs/accessibility.md) and [testing](docs/testing.md).

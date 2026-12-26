/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
export type PlantStage = 'Bud' | 'Bloom' | 'Fruit';
export interface PhenologyRecord { id: number; date: string; plant: string; stage: PlantStage; }
/** Records include all stages even while the visible calendar is filtered. */
export interface PhenologyChangeDetail { selectedDate: string; records: PhenologyRecord[]; }
export type PhenologyChangeEvent = CustomEvent<PhenologyChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-phenology-change': PhenologyChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-phenology-change': PhenologyChangeEvent; }
}

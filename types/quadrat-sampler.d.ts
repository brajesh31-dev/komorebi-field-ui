/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
/** Marked indices are sorted zero-based grid positions, 0–24. */
export interface CoverChangeDetail { count: number; percentage: number; marked: number[]; }
export type CoverChangeEvent = CustomEvent<CoverChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-cover-change': CoverChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-cover-change': CoverChangeEvent; }
}

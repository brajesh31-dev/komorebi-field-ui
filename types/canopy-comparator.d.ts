/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
export type CanopySeason = 'Summer' | 'Autumn';
/** Reveal percentages, not measured canopy density. */
export interface CanopyChangeDetail {
  left: CanopySeason;
  right: CanopySeason;
  leftReveal: number;
  rightReveal: number;
}
export type CanopyChangeEvent = CustomEvent<CanopyChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-canopy-change': CanopyChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-canopy-change': CanopyChangeEvent; }
}

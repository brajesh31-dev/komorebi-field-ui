/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
/** Elevations and sums in metres; segment grades in signed percent. Fixed model distance 2 km. */
export interface GradientChangeDetail {
  elevations: number[];
  ascent: number;
  descent: number;
  grades: number[];
  distanceMetres: 2000;
}
export type GradientChangeEvent = CustomEvent<GradientChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-gradient-change': GradientChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-gradient-change': GradientChangeEvent; }
}

/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
/** Values are millimetres; missing readings and empty aggregate values are null. */
export interface RainfallChangeDetail {
  readings: (number | null)[];
  recordedCount: number;
  total: number | null;
  mean: number | null;
}
export type RainfallChangeEvent = CustomEvent<RainfallChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-rainfall-change': RainfallChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-rainfall-change': RainfallChangeEvent; }
}

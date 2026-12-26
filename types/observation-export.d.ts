/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
export interface ObservationRecord {
  id: number;
  /** Local datetime string; no timezone is supplied by the control. */
  time: string;
  subject: string;
  place: string;
  notes: string;
}
/** Local notebook records; no upload or persistence guarantee. */
export interface ObservationChangeDetail { count: number; records: ObservationRecord[]; }
export type ObservationChangeEvent = CustomEvent<ObservationChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-observation-change': ObservationChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-observation-change': ObservationChangeEvent; }
}

/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
export interface SpecimenRecord {
  id: number;
  name: string;
  family: string;
  status: 'Filed' | 'Pending';
}
/** Records include non-visible entries; selected is null when no matching drawer exists. */
export interface SpecimenChangeDetail { records: SpecimenRecord[]; selected: SpecimenRecord | null; }
export type SpecimenChangeEvent = CustomEvent<SpecimenChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-specimen-change': SpecimenChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-specimen-change': SpecimenChangeEvent; }
}

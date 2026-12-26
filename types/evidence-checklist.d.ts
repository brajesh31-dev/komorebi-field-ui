/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
export type EvidenceItem = 'Date and time' | 'Context and habitat' | 'Overall appearance' | 'Detail photograph or sketch' | 'Reproductive features' | 'Uncertainty note';
/** Documentation completeness, never identification certainty. */
export interface EvidenceChangeDetail {
  checked: EvidenceItem[];
  count: number;
  total: 6;
  completeness: number;
}
export type EvidenceChangeEvent = CustomEvent<EvidenceChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-evidence-change': EvidenceChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-evidence-change': EvidenceChangeEvent; }
}

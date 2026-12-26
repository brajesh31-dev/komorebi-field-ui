/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
export interface PackingItem { name: string; weight: number; packed: boolean; }
/** All weight fields are integer grams. Negative remaining means over budget. */
export interface PackingChangeDetail {
  items: PackingItem[];
  budget: number;
  totalWeight: number;
  remaining: number;
  packedCount: number;
}
export type PackingChangeEvent = CustomEvent<PackingChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-packing-change': PackingChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-packing-change': PackingChangeEvent; }
}

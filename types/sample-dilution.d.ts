/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
/** Invalid input emits only valid:false. This is an educational coloured-water calculator. */
export type MixtureChangeDetail = { valid: false } | {
  valid: true;
  startingStrength: number;
  targetStrength: number;
  volume: number;
  stockVolume: number;
  waterVolume: number;
  unit: 'mL' | 'L';
};
export type MixtureChangeEvent = CustomEvent<MixtureChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-mixture-change': MixtureChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-mixture-change': MixtureChangeEvent; }
}

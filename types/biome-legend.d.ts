/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
export interface BiomeLayer {
  id: 'forest' | 'meadow' | 'water';
  name: string;
  opacity: number;
  show: boolean;
  color: string;
}
/** All three tracing sheets, including hidden layers; opacity is a percentage. */
export interface BiomeChangeDetail { layers: BiomeLayer[]; }
export type BiomeChangeEvent = CustomEvent<BiomeChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-biome-change': BiomeChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-biome-change': BiomeChangeEvent; }
}

/** Type-only contract for the existing IIFE. No JavaScript runtime exports.
 * Listen on the control root or a light-DOM ancestor before executing its script.
 * Event detail is a snapshot; mutation is not a control setter.
 */
export type ObservationTimerState = 'ready' | 'running' | 'paused' | 'done';
/** Notification snapshot. Initial render does not emit; progress animation frames do not emit. */
export interface TimerChangeDetail {
  state: ObservationTimerState;
  durationMs: number;
  remainingMs: number;
}
export type TimerChangeEvent = CustomEvent<TimerChangeDetail>;
declare global {
  interface DocumentEventMap { 'komorebi-timer-change': TimerChangeEvent; }
  interface HTMLElementEventMap { 'komorebi-timer-change': TimerChangeEvent; }
}

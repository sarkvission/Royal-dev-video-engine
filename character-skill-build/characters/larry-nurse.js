// Larry Nurse — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_nurse',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Nurse", "outfit": "scrubs", "top": "#f2a7c3", "trousers": "#2f4b7c", "hat": "nurseCap", "hatColor": "#ffffff", "emblem": "cross", "emblemColor": "#d63a3a", "prop": "syringe", "propColor": "#3a7bd5", "ex": []}),
};

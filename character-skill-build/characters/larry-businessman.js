// Larry Businessman — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_businessman',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Businessman", "outfit": "suit", "top": "#39445a", "trousers": "#39445a", "hat": "none", "hatColor": "#39445a", "emblem": "tie", "emblemColor": "#b23a3a", "prop": "briefcase", "propColor": "#2a2f38", "ex": []}),
};

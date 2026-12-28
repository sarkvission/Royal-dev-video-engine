// Larry Tracksuit Red — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tracksuit_red',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tracksuit Red", "outfit": "hoodie", "top": "#b23a3a", "trousers": "#7a1f2b", "hat": "cap", "emblem": "tracksuit", "prop": "none", "ex": [], "hatColor": "#7a1f2b", "emblemColor": "#f2d13d", "shoes": "#f4f4f2"}),
};

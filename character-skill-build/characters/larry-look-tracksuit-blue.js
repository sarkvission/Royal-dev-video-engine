// Larry Tracksuit Blue — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tracksuit_blue',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tracksuit Blue", "outfit": "hoodie", "top": "#2f4b7c", "trousers": "#1d3557", "hat": "none", "emblem": "tracksuit", "prop": "none", "ex": [], "emblemColor": "#ffffff", "shoes": "#f4f4f2"}),
};

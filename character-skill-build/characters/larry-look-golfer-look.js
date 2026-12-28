// Larry Golfer Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_golfer_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Golfer Look", "outfit": "shirt", "top": "#a8dcb2", "trousers": "#f2ead6", "hat": "visorCap", "emblem": "none", "prop": "none", "ex": [], "hatColor": "#1d7a4a", "pattern": "argyle", "patternColor": "#1d7a4a", "shoes": "#ffffff"}),
};

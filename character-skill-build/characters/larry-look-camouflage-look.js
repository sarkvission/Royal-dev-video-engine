// Larry Camouflage Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_camouflage_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Camouflage Look", "outfit": "tee", "top": "#6a7a4a", "trousers": "#4a5540", "hat": "cap", "emblem": "none", "prop": "none", "ex": ["boots:#3a2a22"], "hatColor": "#4a5540", "pattern": "camo", "patternColor": "#3a4a2e"}),
};

// Larry Holi Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_holi_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Holi Look", "outfit": "tee", "top": "#ffffff", "trousers": "#3a6bb5", "hat": "bandana", "emblem": "none", "prop": "none", "ex": ["warpaint"], "hatColor": "#e83a8c", "pattern": "tieDye", "patternColor": "#e83a8c", "shoes": "#f4f4f2"}),
};

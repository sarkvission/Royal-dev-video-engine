// Larry Ghost Costume — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_ghost_costume',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Ghost Costume", "outfit": "tee", "top": "#eef4f8", "trousers": "#e8edf2", "hat": "hood", "emblem": "ghost", "prop": "none", "ex": [], "hatColor": "#eef4f8", "emblemColor": "#dfe8ee", "lower": {"length": 1.45, "flare": 9}, "skirtColor": "#ffffff", "shoes": "#e8edf2"}),
};

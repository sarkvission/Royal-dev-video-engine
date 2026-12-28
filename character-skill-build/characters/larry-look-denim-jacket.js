// Larry Denim Jacket — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_denim_jacket',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Denim Jacket", "outfit": "shirt", "top": "#ffffff", "trousers": "#2f4b7c", "hat": "cap", "emblem": "denimJacket", "prop": "none", "ex": [], "hatColor": "#2f4b7c", "emblemColor": "#3a6bb5", "shoes": "#f4f4f2"}),
};

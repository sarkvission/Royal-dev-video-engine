// Larry Blazer Maroon — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_blazer_maroon',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Blazer Maroon", "outfit": "plainCoat", "top": "#7a1f2b", "trousers": "#232833", "hat": "none", "emblem": "blazer", "prop": "none", "ex": [], "emblemColor": "#7a1f2b", "shoes": "#2a2f38", "clean": 1}),
};

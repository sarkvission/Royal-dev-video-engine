// Larry Velvet Party — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_velvet_party',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Velvet Party", "outfit": "plainCoat", "top": "#5e1a4a", "trousers": "#232833", "hat": "none", "emblem": "chainThin", "prop": "none", "ex": [], "emblemColor": "#f2b33d", "shoes": "#15151c", "clean": 1}),
};

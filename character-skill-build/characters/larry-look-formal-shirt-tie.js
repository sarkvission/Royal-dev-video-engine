// Larry Formal Shirt Tie — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_formal_shirt_tie',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Formal Shirt Tie", "outfit": "shirt", "top": "#bfe3f5", "trousers": "#2f4b7c", "hat": "none", "emblem": "tie", "prop": "none", "ex": ["glasses"], "emblemColor": "#7a1f2b", "shoes": "#2a2f38"}),
};

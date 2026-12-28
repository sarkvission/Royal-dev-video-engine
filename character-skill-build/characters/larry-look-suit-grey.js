// Larry Suit Grey — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_suit_grey',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Suit Grey", "outfit": "suit", "top": "#5a6472", "trousers": "#4a5260", "hat": "none", "emblem": "tie", "prop": "briefcase", "ex": [], "emblemColor": "#b23a3a", "propColor": "#5a3a22", "inner": "#ffffff", "shoes": "#2a2f38"}),
};

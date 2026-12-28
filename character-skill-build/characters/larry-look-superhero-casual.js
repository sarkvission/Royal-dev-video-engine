// Larry Superhero Casual — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_superhero_casual',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Superhero Casual", "outfit": "tee", "top": "#2f6fd6", "trousers": "#b23a3a", "hat": "none", "emblem": "superheroSuit", "prop": "none", "ex": ["cape:#d63a3a", "heromask", "boots:#b23a3a"], "emblemColor": "#d63a3a"}),
};

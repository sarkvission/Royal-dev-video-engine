// Larry Astronaut Casual — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_astronaut_casual',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Astronaut Casual", "outfit": "tee", "top": "#e8edf2", "trousers": "#c9d2dc", "hat": "astronaut", "emblem": "spaceSuit", "prop": "none", "ex": [], "hatColor": "#e8edf2", "emblemColor": "#d63a3a", "shoes": "#8a97a5"}),
};

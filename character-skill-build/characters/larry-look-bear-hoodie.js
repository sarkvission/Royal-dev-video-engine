// Larry Bear Hoodie — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_bear_hoodie',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Bear Hoodie", "outfit": "hoodie", "top": "#a8743c", "trousers": "#6b4226", "hat": "animalHood", "emblem": "graphicCircle", "prop": "none", "ex": [], "hatColor": "#a8743c", "emblemColor": "#f2ead6", "shoes": "#5a3a22"}),
};

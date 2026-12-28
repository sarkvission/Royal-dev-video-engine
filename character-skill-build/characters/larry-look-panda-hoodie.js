// Larry Panda Hoodie — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_panda_hoodie',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Panda Hoodie", "outfit": "hoodie", "top": "#ffffff", "trousers": "#232833", "hat": "animalHood", "emblem": "graphicCircle", "prop": "none", "ex": [], "hatColor": "#232833", "emblemColor": "#232833", "shoes": "#232833"}),
};

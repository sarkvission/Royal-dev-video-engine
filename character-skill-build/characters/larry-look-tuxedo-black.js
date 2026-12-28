// Larry Tuxedo Black — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tuxedo_black',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tuxedo Black", "outfit": "suit", "top": "#15151c", "trousers": "#15151c", "hat": "none", "emblem": "tuxedo", "prop": "none", "ex": [], "emblemColor": "#15151c", "inner": "#ffffff", "shoes": "#15151c"}),
};

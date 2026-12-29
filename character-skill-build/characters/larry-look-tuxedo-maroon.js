// Larry Tuxedo Maroon — blazer colour variant (2026-12-28, user order: red/blue/green/yellow/maroon).
// Same Larry face/hair/rig (base 'larry'), tuxedo look in maroon, sunglasses locked (shades);
// all 624 actions + 110 expressions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tuxedo_maroon',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tuxedo Maroon", "outfit": "suit", "top": "#6d1220", "trousers": "#6d1220", "hat": "none", "emblem": "tuxedo", "prop": "none", "ex": ["shades"], "emblemColor": "#6d1220", "inner": "#ffffff", "shoes": "#15151c"}),
};

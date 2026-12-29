// Larry Tuxedo Red — blazer colour variant (2026-12-28, user order: red/blue/green/yellow/maroon).
// Same Larry face/hair/rig (base 'larry'), tuxedo look in red, sunglasses locked (shades);
// all 624 actions + 110 expressions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tuxedo_red',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tuxedo Red", "outfit": "suit", "top": "#b3122e", "trousers": "#b3122e", "hat": "none", "emblem": "tuxedo", "prop": "none", "ex": ["shades"], "emblemColor": "#b3122e", "inner": "#ffffff", "shoes": "#15151c"}),
};

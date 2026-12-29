// Larry Tuxedo Green — blazer colour variant (2026-12-28, user order: red/blue/green/yellow/maroon).
// Same Larry face/hair/rig (base 'larry'), tuxedo look in green, sunglasses locked (shades);
// all 624 actions + 110 expressions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tuxedo_green',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tuxedo Green", "outfit": "suit", "top": "#065f46", "trousers": "#065f46", "hat": "none", "emblem": "tuxedo", "prop": "none", "ex": ["shades"], "emblemColor": "#065f46", "inner": "#ffffff", "shoes": "#15151c"}),
};

// Larry Tuxedo Blue — blazer colour variant (2026-12-28, user order: red/blue/green/yellow/maroon).
// Same Larry face/hair/rig (base 'larry'), tuxedo look in blue, sunglasses locked (shades);
// all 624 actions + 110 expressions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tuxedo_blue',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tuxedo Blue", "outfit": "suit", "top": "#1e40af", "trousers": "#1e40af", "hat": "none", "emblem": "tuxedo", "prop": "none", "ex": ["shades"], "emblemColor": "#1e40af", "inner": "#ffffff", "shoes": "#15151c"}),
};

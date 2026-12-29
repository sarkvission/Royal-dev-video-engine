// Larry Tuxedo Yellow — blazer colour variant (2026-12-28, user order: red/blue/green/yellow/maroon).
// Same Larry face/hair/rig (base 'larry'), tuxedo look in yellow, sunglasses locked (shades);
// all 624 actions + 110 expressions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tuxedo_yellow',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tuxedo Yellow", "outfit": "suit", "top": "#d99a06", "trousers": "#d99a06", "hat": "none", "emblem": "tuxedo", "prop": "none", "ex": ["shades"], "emblemColor": "#d99a06", "inner": "#ffffff", "shoes": "#15151c"}),
};

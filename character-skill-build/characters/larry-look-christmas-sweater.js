// Larry Christmas Sweater — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_christmas_sweater',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Christmas Sweater", "outfit": "tee", "top": "#1d7a4a", "trousers": "#7a1f2b", "hat": "santa", "emblem": "sweater", "prop": "gift", "ex": [], "hatColor": "#d63a3a", "emblemColor": "#1d7a4a", "pattern": "snow", "patternColor": "#ffffff", "propColor": "#d63a3a", "shoes": "#5a3a22"}),
};

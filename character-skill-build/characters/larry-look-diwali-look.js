// Larry Diwali Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_diwali_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Diwali Look", "outfit": "plainCoat", "top": "#f28c28", "trousers": "#7a1f2b", "hat": "none", "emblem": "kurta", "prop": "lantern", "ex": ["tilak"], "emblemColor": "#f28c28", "pattern": "glitter", "patternColor": "#f2d13d", "propColor": "#d63a3a", "shoes": "#8a5a2b", "lower": {"length": 1.05, "flare": 4}, "skirtColor": "#f28c28", "clean": 1}),
};

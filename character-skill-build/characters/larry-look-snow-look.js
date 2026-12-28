// Larry Snow Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_snow_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Snow Look", "outfit": "plainCoat", "top": "#7ae0f5", "trousers": "#3a7bd5", "hat": "ushanka", "emblem": "furTrim", "prop": "none", "ex": ["muffler:#3a7bd5", "boots:#3a4a5e"], "hatColor": "#bfe3f5", "emblemColor": "#ffffff", "lower": {"length": 1.1, "flare": 6}, "skirtColor": "#7ae0f5", "clean": 1}),
};

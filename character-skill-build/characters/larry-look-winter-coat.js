// Larry Winter Coat — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_winter_coat',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Winter Coat", "outfit": "plainCoat", "top": "#3a4a5e", "trousers": "#232833", "hat": "beanie", "emblem": "furTrim", "prop": "none", "ex": ["muffler:#d63a3a", "boots:#2a1a10"], "hatColor": "#d63a3a", "emblemColor": "#f2ead6", "lower": {"length": 1.1, "flare": 5}, "skirtColor": "#3a4a5e", "clean": 1}),
};

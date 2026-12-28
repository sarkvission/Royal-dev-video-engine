// Larry Viking Fur — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_viking_fur',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Viking Fur", "outfit": "plainCoat", "top": "#6b4226", "trousers": "#4a3226", "hat": "viking", "emblem": "furTrim", "prop": "axe", "ex": ["beard", "boots:#3a2a22"], "hatColor": "#8a97a5", "emblemColor": "#d9c9a8", "propColor": "#aeb6c0", "lower": {"length": 1.0, "flare": 6}, "skirtColor": "#6b4226", "clean": 1}),
};

// Larry Biker Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_biker_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Biker Look", "outfit": "plainCoat", "top": "#3a2a22", "trousers": "#232833", "hat": "bandana", "emblem": "leatherJacket", "prop": "none", "ex": ["shades", "boots:#2a1a10"], "hatColor": "#d63a3a", "emblemColor": "#4a3226", "clean": 1}),
};

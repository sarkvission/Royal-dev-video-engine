// Larry Leather Jacket — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_leather_jacket',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Leather Jacket", "outfit": "plainCoat", "top": "#232833", "trousers": "#151a24", "hat": "none", "emblem": "leatherJacket", "prop": "none", "ex": ["shades", "boots:#151a24"], "emblemColor": "#2e3440", "clean": 1}),
};

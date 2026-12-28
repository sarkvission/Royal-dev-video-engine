// Larry Knight Armor — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_knight_armor',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Knight Armor", "outfit": "plainCoat", "top": "#aeb6c0", "trousers": "#5a6472", "hat": "knight", "emblem": "armor", "prop": "shield", "ex": ["cape:#b23a3a"], "hatColor": "#c9d2dc", "emblemColor": "#c9d2dc", "propColor": "#3a7bd5", "shoes": "#5a6472", "clean": 1}),
};

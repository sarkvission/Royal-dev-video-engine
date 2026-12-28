// Larry Rockstar Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_rockstar_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Rockstar Look", "outfit": "plainCoat", "top": "#15151c", "trousers": "#232833", "hat": "bandana", "emblem": "leatherJacket", "prop": "guitar", "ex": ["shades"], "hatColor": "#15151c", "emblemColor": "#232833", "propColor": "#d63a3a", "shoes": "#15151c", "clean": 1}),
};

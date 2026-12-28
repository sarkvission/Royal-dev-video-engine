// Larry DJ Party — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_dj_party',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry DJ Party", "outfit": "hoodie", "top": "#232833", "trousers": "#15151c", "hat": "headphones", "emblem": "bolt", "prop": "none", "ex": ["shades"], "hatColor": "#e83a8c", "emblemColor": "#7ae0f5", "shoes": "#f4f4f2"}),
};

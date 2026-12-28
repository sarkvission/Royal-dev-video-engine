// Larry Hawaiian Shirt — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_hawaiian_shirt',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Hawaiian Shirt", "outfit": "shirt", "top": "#f2762e", "trousers": "#1d7a6b", "hat": "strawHat", "emblem": "none", "prop": "none", "ex": ["shades"], "hatColor": "#d63a3a", "pattern": "floral", "patternColor": "#f7d774", "shoes": "#f4f4f2"}),
};

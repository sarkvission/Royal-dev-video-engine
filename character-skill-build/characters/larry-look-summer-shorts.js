// Larry Summer Shorts Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_summer_shorts',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Summer Shorts Look", "outfit": "tee", "top": "#f7d774", "trousers": "#f0c8a0", "hat": "cap", "emblem": "graphicSun", "prop": "ball", "ex": ["shades"], "hatColor": "#f28c28", "emblemColor": "#f28c28", "propColor": "#d63a3a", "shoes": "#f4f4f2", "lower": {"length": 1.0, "flare": 5}, "skirtColor": "#3a7bd5"}),
};

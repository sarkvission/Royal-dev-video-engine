// Larry Beach Shirt — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_beach_shirt',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Beach Shirt", "outfit": "shirt", "top": "#7ae0f5", "trousers": "#f2d98a", "hat": "sunHat", "emblem": "graphicPalm", "prop": "none", "ex": ["shades"], "hatColor": "#f2d98a", "emblemColor": "#1d7a4a", "shoes": "#f28c28"}),
};

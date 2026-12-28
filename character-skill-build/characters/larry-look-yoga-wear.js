// Larry Yoga Wear — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_yoga_wear',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Yoga Wear", "outfit": "tee", "top": "#7ac8a8", "trousers": "#3a5e4a", "hat": "yogaBun", "emblem": "graphicCircle", "prop": "none", "ex": [], "hatColor": "#2fbf71", "emblemColor": "#ffffff", "shoes": "#f2ead6"}),
};

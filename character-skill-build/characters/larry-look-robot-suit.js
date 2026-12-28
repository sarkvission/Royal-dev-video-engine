// Larry Robot Suit — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_robot_suit',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Robot Suit", "outfit": "tee", "top": "#c9d2dc", "trousers": "#8a97a5", "hat": "robot", "emblem": "robotBody", "prop": "none", "ex": [], "hatColor": "#c9d2dc", "emblemColor": "#c9d2dc", "shoes": "#5a6472"}),
};

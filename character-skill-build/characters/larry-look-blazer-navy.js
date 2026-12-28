// Larry Blazer Navy — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_blazer_navy',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Blazer Navy", "outfit": "plainCoat", "top": "#1d3557", "trousers": "#8a97a5", "hat": "none", "emblem": "blazer", "prop": "none", "ex": [], "emblemColor": "#1d3557", "shoes": "#5a3a22", "clean": 1}),
};

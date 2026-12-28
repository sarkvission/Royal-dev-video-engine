// Larry Raincoat Yellow — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_raincoat_yellow',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Raincoat Yellow", "outfit": "plainCoat", "top": "#f7c948", "trousers": "#2f4b7c", "hat": "rainHat", "emblem": "raincoat", "prop": "none", "ex": ["boots:#d63a3a"], "hatColor": "#f7c948", "emblemColor": "#f7c948", "lower": {"length": 1.05, "flare": 5}, "skirtColor": "#f7c948", "clean": 1}),
};

// Larry Kurta Mint — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_kurta_mint',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Kurta Mint", "outfit": "plainCoat", "top": "#7ac8a8", "trousers": "#ffffff", "hat": "none", "emblem": "kurta", "prop": "none", "ex": [], "emblemColor": "#7ac8a8", "shoes": "#8a5a2b", "lower": {"length": 1.05, "flare": 4}, "skirtColor": "#7ac8a8", "clean": 1}),
};

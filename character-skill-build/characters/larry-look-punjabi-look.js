// Larry Punjabi Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_punjabi_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Punjabi Look", "outfit": "plainCoat", "top": "#2f7ab5", "trousers": "#ffffff", "hat": "turban", "emblem": "kurta", "prop": "none", "ex": [], "hatColor": "#f28c28", "emblemColor": "#2f7ab5", "shoes": "#8a5a2b", "lower": {"length": 1.0, "flare": 4}, "skirtColor": "#2f7ab5", "clean": 1}),
};

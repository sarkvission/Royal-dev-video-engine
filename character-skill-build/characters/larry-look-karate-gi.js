// Larry Karate Gi — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_karate_gi',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Karate Gi", "outfit": "plainCoat", "top": "#ffffff", "trousers": "#ffffff", "hat": "karateBand", "emblem": "robe", "prop": "none", "ex": [], "hatColor": "#ffffff", "emblemColor": "#232833", "shoes": "#f2ead6", "lower": {"length": 0.9, "flare": 4}, "skirtColor": "#ffffff", "clean": 1}),
};

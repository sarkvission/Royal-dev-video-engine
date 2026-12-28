// Larry Boxer Robe — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_boxer_robe',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Boxer Robe", "outfit": "plainCoat", "top": "#d63a3a", "trousers": "#7a1f2b", "hat": "none", "emblem": "robe", "prop": "gloveBox", "ex": ["cape:#7a1f2b"], "emblemColor": "#f2b33d", "propColor": "#d63a3a", "shoes": "#f4f4f2", "lower": {"length": 1.0, "flare": 5}, "skirtColor": "#d63a3a", "clean": 1}),
};

// Larry Samurai Kimono — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_samurai_kimono',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Samurai Kimono", "outfit": "plainCoat", "top": "#2a3a5e", "trousers": "#232833", "hat": "samurai", "emblem": "kimono", "prop": "sword", "ex": [], "hatColor": "#2a3a5e", "emblemColor": "#2a3a5e", "propColor": "#c9d6e2", "shoes": "#5a3a22", "lower": {"length": 1.1, "flare": 6}, "skirtColor": "#2a3a5e", "clean": 1}),
};

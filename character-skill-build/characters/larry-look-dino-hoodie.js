// Larry Dino Hoodie — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_dino_hoodie',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Dino Hoodie", "outfit": "hoodie", "top": "#2fbf71", "trousers": "#1d7a4a", "hat": "dinoHood", "emblem": "none", "prop": "none", "ex": [], "hatColor": "#2fbf71", "pattern": "dots", "patternColor": "#f7d774", "shoes": "#1d7a4a"}),
};

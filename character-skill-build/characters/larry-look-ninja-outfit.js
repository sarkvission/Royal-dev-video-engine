// Larry Ninja Outfit — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_ninja_outfit',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Ninja Outfit", "outfit": "tee", "top": "#232833", "trousers": "#151a24", "hat": "hood", "emblem": "belt", "prop": "sword", "ex": ["mask"], "hatColor": "#232833", "emblemColor": "#d63a3a", "propColor": "#c9d6e2", "shoes": "#15151c"}),
};

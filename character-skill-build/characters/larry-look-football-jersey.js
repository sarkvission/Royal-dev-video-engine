// Larry Football Jersey — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_football_jersey',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Football Jersey", "outfit": "tee", "top": "#d63a3a", "trousers": "#ffffff", "hat": "none", "emblem": "jersey", "prop": "ball", "ex": [], "emblemColor": "#ffffff", "propColor": "#232833", "shoes": "#232833"}),
};

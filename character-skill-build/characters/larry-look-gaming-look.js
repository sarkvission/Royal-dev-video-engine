// Larry Gaming Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_gaming_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Gaming Look", "outfit": "hoodie", "top": "#232833", "trousers": "#151a24", "hat": "headphones", "emblem": "bolt", "prop": "controller", "ex": [], "hatColor": "#232833", "emblemColor": "#7ae0f5", "pattern": "neonGrid", "patternColor": "#3a7bd5", "propColor": "#232833", "shoes": "#232833"}),
};

// Larry Basketball Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_basketball_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Basketball Look", "outfit": "tee", "top": "#f28c28", "trousers": "#232833", "hat": "headband", "emblem": "jersey", "prop": "ball", "ex": [], "hatColor": "#232833", "emblemColor": "#232833", "propColor": "#f28c28", "shoes": "#f4f4f2"}),
};

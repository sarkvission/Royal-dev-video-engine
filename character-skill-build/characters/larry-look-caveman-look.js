// Larry Caveman Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_caveman_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Caveman Look", "outfit": "tee", "top": "#c98a4a", "trousers": "#8a5a2b", "hat": "none", "emblem": "caveman", "prop": "axe", "ex": ["boots:#5a3a22"], "emblemColor": "#c98a4a", "propColor": "#aeb6c0"}),
};

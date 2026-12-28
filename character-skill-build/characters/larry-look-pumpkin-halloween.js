// Larry Pumpkin Halloween — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_pumpkin_halloween',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Pumpkin Halloween", "outfit": "tee", "top": "#f2762e", "trousers": "#232833", "hat": "none", "emblem": "pumpkin", "prop": "none", "ex": [], "emblemColor": "#f2762e", "wide": 1.35, "shoes": "#232833"}),
};

// Larry Picnic Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_picnic_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Picnic Look", "outfit": "tee", "top": "#f7e3c8", "trousers": "#a8dcb2", "hat": "strawHat", "emblem": "none", "prop": "gift", "ex": [], "hatColor": "#d63a3a", "pattern": "checks", "patternColor": "#d63a3a", "propColor": "#f28c28", "shoes": "#f4f4f2"}),
};

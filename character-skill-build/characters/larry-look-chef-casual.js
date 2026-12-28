// Larry Chef Casual — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_chef_casual',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Chef Casual", "outfit": "shirt", "top": "#ffffff", "trousers": "#232833", "hat": "chef", "emblem": "scarf", "prop": "rollingPin", "ex": [], "hatColor": "#ffffff", "emblemColor": "#d63a3a", "pattern": "checks", "patternColor": "#aeb6c0", "propColor": "#e0b57e", "shoes": "#2a2f38"}),
};

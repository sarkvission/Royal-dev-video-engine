// Larry Pirate Style — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_pirate_style',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Pirate Style", "outfit": "shirt", "top": "#ffffff", "trousers": "#232833", "hat": "pirate", "emblem": "graphicSkull", "prop": "sword", "ex": ["eyepatch", "boots:#2a1a10"], "hatColor": "#232833", "emblemColor": "#d63a3a", "pattern": "stripesH", "patternColor": "#b23a3a", "propColor": "#c9d6e2"}),
};

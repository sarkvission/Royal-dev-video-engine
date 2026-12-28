// Larry Cowboy Style — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_cowboy_style',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Cowboy Style", "outfit": "shirt", "top": "#b23a3a", "trousers": "#2f4b7c", "hat": "cowboy", "emblem": "vest", "prop": "none", "ex": ["boots:#5a3a22"], "hatColor": "#8a5a2b", "emblemColor": "#6b4226", "pattern": "checks", "patternColor": "#ffffff"}),
};

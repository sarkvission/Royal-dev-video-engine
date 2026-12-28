// Larry Monsoon Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_monsoon_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Monsoon Look", "outfit": "hoodie", "top": "#2f7ab5", "trousers": "#232833", "hat": "hood", "emblem": "raincoat", "prop": "none", "ex": ["boots:#f7c948"], "hatColor": "#2f7ab5", "emblemColor": "#2f7ab5", "shoes": "#f7c948"}),
};

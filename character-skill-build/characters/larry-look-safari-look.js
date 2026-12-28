// Larry Safari Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_safari_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Safari Look", "outfit": "shirt", "top": "#c9b98f", "trousers": "#8a7a5e", "hat": "safariHat", "emblem": "pockets", "prop": "none", "ex": ["crossbody:#6b4226", "boots:#5a3a22"], "hatColor": "#c9b98f", "emblemColor": "#8a7a5e"}),
};

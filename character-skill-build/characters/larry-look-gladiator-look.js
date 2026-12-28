// Larry Gladiator Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_gladiator_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Gladiator Look", "outfit": "tee", "top": "#8a5a2b", "trousers": "#6b4226", "hat": "romanHelmet", "emblem": "gladiator", "prop": "shield", "ex": ["boots:#5a3a22"], "hatColor": "#c9a83d", "emblemColor": "#c9a83d", "propColor": "#b23a3a"}),
};

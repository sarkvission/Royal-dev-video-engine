// Larry Reindeer Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_reindeer_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Reindeer Look", "outfit": "hoodie", "top": "#a8743c", "trousers": "#6b4226", "hat": "reindeer", "emblem": "heart", "prop": "none", "ex": ["rednose"], "hatColor": "#d63a3a", "emblemColor": "#d63a3a", "shoes": "#5a3a22"}),
};

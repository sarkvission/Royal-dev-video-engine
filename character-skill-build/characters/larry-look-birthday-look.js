// Larry Birthday Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_birthday_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Birthday Look", "outfit": "tee", "top": "#3a7bd5", "trousers": "#232833", "hat": "partyHat", "emblem": "graphicDiamond", "prop": "balloon", "ex": [], "hatColor": "#e83a8c", "emblemColor": "#f2d13d", "pattern": "glitter", "patternColor": "#ffffff", "propColor": "#d63a3a", "shoes": "#f4f4f2"}),
};

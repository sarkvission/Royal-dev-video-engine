// Larry College Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_college_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry College Look", "outfit": "hoodie", "top": "#7a1f2b", "trousers": "#39445a", "hat": "cap", "emblem": "graphicCrown", "prop": "book", "ex": ["backpack", "glasses"], "hatColor": "#f2ead6", "emblemColor": "#f2b33d", "propColor": "#2f6fd6", "shoes": "#f4f4f2"}),
};

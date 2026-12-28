// Larry Winter Sweater — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_winter_sweater',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Winter Sweater", "outfit": "tee", "top": "#b23a3a", "trousers": "#39445a", "hat": "beanie", "emblem": "sweater", "prop": "cup", "ex": ["muffler:#f2ead6"], "hatColor": "#f2ead6", "emblemColor": "#b23a3a", "propColor": "#f2b33d", "shoes": "#5a3a22"}),
};

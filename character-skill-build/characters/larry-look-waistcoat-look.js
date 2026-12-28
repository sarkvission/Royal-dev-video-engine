// Larry Waistcoat Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_waistcoat_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Waistcoat Look", "outfit": "shirt", "top": "#ffffff", "trousers": "#39445a", "hat": "flatCap", "emblem": "waistcoat", "prop": "none", "ex": [], "hatColor": "#5a4632", "emblemColor": "#3a4a5e", "shoes": "#5a3a22"}),
};

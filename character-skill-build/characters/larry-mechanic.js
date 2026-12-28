// Larry Mechanic — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_mechanic',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Mechanic", "outfit": "shirt", "top": "#2f4b7c", "trousers": "#232833", "hat": "cap", "hatColor": "#d63a3a", "emblem": "pockets", "emblemColor": "#1d3355", "prop": "wrench", "propColor": "#aeb6c0", "ex": ["apron:#39445a"]}),
};

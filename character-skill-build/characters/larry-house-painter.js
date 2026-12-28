// Larry House Painter — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_house_painter',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry House Painter", "outfit": "tee", "top": "#e8edf2", "trousers": "#e8edf2", "hat": "cap", "hatColor": "#ffffff", "emblem": "patches", "emblemColor": "#3a7bd5", "prop": "roller", "propColor": "#3a7bd5", "ex": ["apron:#c9d2dc"]}),
};

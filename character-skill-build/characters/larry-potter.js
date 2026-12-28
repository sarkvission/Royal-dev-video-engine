// Larry Potter — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_potter',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Potter", "outfit": "tee", "top": "#b26a4a", "trousers": "#6b4a36", "hat": "bandana", "hatColor": "#7a4a36", "emblem": "patches", "emblemColor": "#8c5238", "prop": "pot", "propColor": "#b26a4a", "ex": ["apron:#8c5238"]}),
};

// Larry Surfer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_surfer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Surfer", "outfit": "tee", "top": "#2ac8b8", "trousers": "#e84a2a", "hat": "bandana", "hatColor": "#f2d13d", "emblem": "stripes", "emblemColor": "#ffffff", "prop": "surfboard", "propColor": "#f2b33d", "ex": []}),
};

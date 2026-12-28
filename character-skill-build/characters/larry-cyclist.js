// Larry Cyclist — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_cyclist',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Cyclist", "outfit": "tee", "top": "#2fbf71", "trousers": "#151a24", "hat": "cycleHelmet", "hatColor": "#d63a3a", "emblem": "stripes", "emblemColor": "#ffffff", "prop": "none", "propColor": "#ffffff", "ex": []}),
};

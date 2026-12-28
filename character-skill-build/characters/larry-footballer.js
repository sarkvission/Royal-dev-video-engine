// Larry Footballer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_footballer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Footballer", "outfit": "tee", "top": "#2fbf71", "trousers": "#ffffff", "hat": "none", "hatColor": "#2fbf71", "emblem": "stripes", "emblemColor": "#ffffff", "prop": "ball", "propColor": "#2a2f38", "ex": []}),
};

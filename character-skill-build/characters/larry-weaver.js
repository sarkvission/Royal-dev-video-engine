// Larry Weaver — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_weaver',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Weaver", "outfit": "shirt", "top": "#9c4a6a", "trousers": "#5a3a4a", "hat": "turban", "hatColor": "#c83a7a", "emblem": "stripes", "emblemColor": "#f2d13d", "prop": "yarn", "propColor": "#c83a7a", "ex": []}),
};

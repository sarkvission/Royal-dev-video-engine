// Larry Singer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_singer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Singer", "outfit": "shirt", "top": "#c83a7a", "trousers": "#232833", "hat": "none", "hatColor": "#c83a7a", "emblem": "star", "emblemColor": "#f2d13d", "prop": "mic", "propColor": "#232833", "ex": []}),
};

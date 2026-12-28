// Larry DJ — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_dj',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry DJ", "outfit": "hoodie", "top": "#15151c", "trousers": "#232833", "hat": "headphones", "hatColor": "#d63a3a", "emblem": "bolt", "emblemColor": "#f2d13d", "prop": "mic", "propColor": "#d63a3a", "ex": []}),
};

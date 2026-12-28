// Larry Guard — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_guard',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Guard", "outfit": "shirt", "top": "#39445a", "trousers": "#232833", "hat": "policeCap", "hatColor": "#232833", "emblem": "badge", "emblemColor": "#c9d2dc", "prop": "key", "propColor": "#f2b33d", "ex": ["boots:#151a24"]}),
};

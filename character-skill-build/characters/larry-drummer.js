// Larry Drummer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_drummer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Drummer", "outfit": "tee", "top": "#d63a3a", "trousers": "#232833", "hat": "cap", "hatColor": "#15151c", "emblem": "stripes", "emblemColor": "#ffffff", "prop": "drumsticks", "propColor": "#d9a86a", "ex": []}),
};

// Larry Ninja — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_ninja',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Ninja", "outfit": "tee", "top": "#15151c", "trousers": "#15151c", "hat": "hood", "hatColor": "#15151c", "emblem": "sash", "emblemColor": "#d63a3a", "prop": "sword", "propColor": "#d7dee6", "ex": ["mask", "boots:#151a24"]}),
};

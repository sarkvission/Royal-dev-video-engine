// Larry Gamer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_gamer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Gamer", "outfit": "hoodie", "top": "#232833", "trousers": "#2f4b7c", "hat": "headphones", "hatColor": "#6a4ac8", "emblem": "bolt", "emblemColor": "#2fbf71", "prop": "controller", "propColor": "#232833", "ex": []}),
};

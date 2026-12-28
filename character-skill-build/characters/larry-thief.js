// Larry Chor — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_thief',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Chor", "outfit": "hoodie", "top": "#232833", "trousers": "#151a24", "hat": "beanie", "hatColor": "#151a24", "emblem": "none", "emblemColor": "#f2b33d", "prop": "moneyBag", "propColor": "#3a7a4a", "ex": ["mask"], "smile": -0.1}),
};

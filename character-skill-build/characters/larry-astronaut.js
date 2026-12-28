// Larry Astronaut — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_astronaut',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Astronaut", "outfit": "shirt", "top": "#e8edf2", "trousers": "#c9d2dc", "hat": "astronaut", "hatColor": "#e8edf2", "emblem": "badge", "emblemColor": "#d63a3a", "prop": "flag", "propColor": "#3a7bd5", "ex": ["boots:#8a97a5"], "wide": 1.2}),
};

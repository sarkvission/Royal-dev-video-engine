// Larry Clown — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_clown',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Clown", "outfit": "tee", "top": "#f2d13d", "trousers": "#d63a3a", "hat": "clownWig", "hatColor": "#d63a3a", "emblem": "stripes", "emblemColor": "#3a7bd5", "prop": "balloon", "propColor": "#d63a3a", "ex": ["clownnose"], "wide": 1.15}),
};

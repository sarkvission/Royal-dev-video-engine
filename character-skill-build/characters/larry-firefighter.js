// Larry Firefighter — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_firefighter',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Firefighter", "outfit": "shirt", "top": "#c83a2a", "trousers": "#2a2f38", "hat": "fireHelmet", "hatColor": "#d63a3a", "emblem": "stripes", "emblemColor": "#f2d13d", "prop": "axe", "propColor": "#aeb6c0", "ex": ["boots:#151a24"], "wide": 1.2}),
};

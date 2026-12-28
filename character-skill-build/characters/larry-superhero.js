// Larry Superhero — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_superhero',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Superhero", "outfit": "tee", "top": "#2f4b9c", "trousers": "#d63a3a", "hat": "none", "hatColor": "#2f4b9c", "emblem": "star", "emblemColor": "#f2d13d", "prop": "none", "propColor": "#f2d13d", "ex": ["cape:#d63a3a", "heromask", "maskcolor:#d63a3a", "boots:#d63a3a"], "wide": 1.25}),
};

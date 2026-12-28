// Larry Boxer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_boxer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Boxer", "outfit": "tee", "top": "#d63a3a", "trousers": "#ffffff", "hat": "none", "hatColor": "#d63a3a", "emblem": "stripes", "emblemColor": "#ffffff", "prop": "gloveBox", "propColor": "#d63a3a", "ex": [], "wide": 1.3}),
};

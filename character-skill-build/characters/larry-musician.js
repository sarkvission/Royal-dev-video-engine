// Larry Musician — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_musician',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Musician", "outfit": "shirt", "top": "#2a6b8c", "trousers": "#1d4a5f", "hat": "bandana", "hatColor": "#d63a3a", "emblem": "star", "emblemColor": "#f2d13d", "prop": "guitar", "propColor": "#b26a2a", "ex": []}),
};

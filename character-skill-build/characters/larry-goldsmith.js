// Larry Goldsmith — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_goldsmith',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Goldsmith", "outfit": "shirt", "top": "#8c6a1b", "trousers": "#39445a", "hat": "none", "hatColor": "#8c6a1b", "emblem": "necklace", "emblemColor": "#f2d13d", "prop": "magnifier", "propColor": "#f2b33d", "ex": ["glasses"]}),
};

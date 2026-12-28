// Larry Beekeeper — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_beekeeper',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Beekeeper", "outfit": "shirt", "top": "#f4ede0", "trousers": "#d9c9a8", "hat": "helmet", "hatColor": "#f2d13d", "emblem": "pockets", "emblemColor": "#c9b98f", "prop": "honeyJar", "propColor": "#f2b33d", "ex": ["goggles"]}),
};

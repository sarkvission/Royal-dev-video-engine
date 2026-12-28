// Larry Caveman — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_caveman',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Caveman", "outfit": "tee", "top": "#a8743c", "trousers": "#7a4a26", "hat": "bandana", "hatColor": "#8c6238", "emblem": "patches", "emblemColor": "#7a4a26", "prop": "axe", "propColor": "#8a97a5", "ex": ["beard"], "wide": 1.3}),
};

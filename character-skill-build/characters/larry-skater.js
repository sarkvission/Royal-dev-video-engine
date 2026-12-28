// Larry Skater — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_skater',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Skater", "outfit": "hoodie", "top": "#2a9cc8", "trousers": "#39445a", "hat": "helmet", "hatColor": "#f2b33d", "emblem": "bolt", "emblemColor": "#ffffff", "prop": "skateboard", "propColor": "#d63a3a", "ex": []}),
};

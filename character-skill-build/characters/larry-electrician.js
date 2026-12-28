// Larry Electrician — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_electrician',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Electrician", "outfit": "shirt", "top": "#f2b33d", "trousers": "#39445a", "hat": "helmet", "hatColor": "#f2d13d", "emblem": "bolt", "emblemColor": "#2a2f38", "prop": "screwdriver", "propColor": "#d63a3a", "ex": []}),
};

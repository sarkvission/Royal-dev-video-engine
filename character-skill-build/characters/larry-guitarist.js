// Larry Guitarist — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_guitarist',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Guitarist", "outfit": "tee", "top": "#15151c", "trousers": "#39445a", "hat": "bandana", "hatColor": "#15151c", "emblem": "bolt", "emblemColor": "#d63a3a", "prop": "guitar", "propColor": "#d63a3a", "ex": []}),
};

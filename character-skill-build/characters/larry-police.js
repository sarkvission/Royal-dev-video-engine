// Larry Police — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_police',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Police", "outfit": "shirt", "top": "#b8a06a", "trousers": "#6b5a34", "hat": "policeCap", "hatColor": "#2f4b7c", "emblem": "badge", "emblemColor": "#f2b33d", "prop": "baton", "propColor": "#8a5a2b", "ex": []}),
};

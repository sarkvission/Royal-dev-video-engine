// Larry Traffic Police — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_traffic_police',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Traffic Police", "outfit": "shirt", "top": "#ffffff", "trousers": "#39445a", "hat": "policeCap", "hatColor": "#ffffff", "emblem": "vest", "emblemColor": "#f2d13d", "prop": "flag", "propColor": "#d63a3a", "ex": ["glasses"]}),
};

// Larry Delivery Boy — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_delivery_boy',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Delivery Boy", "outfit": "tee", "top": "#e8862a", "trousers": "#232833", "hat": "helmet", "hatColor": "#e8862a", "emblem": "badge", "emblemColor": "#ffffff", "prop": "gift", "propColor": "#2a9cc8", "ex": []}),
};

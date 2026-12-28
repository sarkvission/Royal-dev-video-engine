// Larry Postman — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_postman',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Postman", "outfit": "shirt", "top": "#3a7bd5", "trousers": "#2f4b7c", "hat": "cap", "hatColor": "#2f4b7c", "emblem": "badge", "emblemColor": "#f2b33d", "prop": "mailBag", "propColor": "#d63a3a", "ex": []}),
};

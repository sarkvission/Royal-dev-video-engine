// Larry Coach — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_coach',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Coach", "outfit": "hoodie", "top": "#2f4b7c", "trousers": "#232833", "hat": "cap", "hatColor": "#d63a3a", "emblem": "badge", "emblemColor": "#f2b33d", "prop": "whistle", "propColor": "#c9d2dc", "ex": []}),
};

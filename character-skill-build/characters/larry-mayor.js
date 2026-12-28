// Larry Mayor — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_mayor',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Mayor", "outfit": "suit", "top": "#2f4b7c", "trousers": "#1d3355", "hat": "none", "hatColor": "#2f4b7c", "emblem": "sash", "emblemColor": "#d63a3a", "prop": "key", "propColor": "#f2b33d", "ex": []}),
};

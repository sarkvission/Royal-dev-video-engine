// Larry Fisherman — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_fisherman',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Fisherman", "outfit": "tee", "top": "#e8c84a", "trousers": "#2f4b7c", "hat": "beanie", "hatColor": "#2f4b7c", "emblem": "stripes", "emblemColor": "#2f6fb2", "prop": "fishingRod", "propColor": "#7a4a26", "ex": ["boots:#2f5a3a"]}),
};

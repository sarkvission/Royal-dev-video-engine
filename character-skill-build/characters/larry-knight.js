// Larry Knight — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_knight',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Knight", "outfit": "shirt", "top": "#aeb6c0", "trousers": "#5a6472", "hat": "knight", "hatColor": "#c9d2dc", "emblem": "armor", "emblemColor": "#aeb6c0", "prop": "shield", "propColor": "#2f4b7c", "ex": ["cape:#2f4b7c", "boots:#5a6472"]}),
};

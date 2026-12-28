// Larry Shopkeeper — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_shopkeeper',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Shopkeeper", "outfit": "shirt", "top": "#3a8c5a", "trousers": "#39445a", "hat": "none", "hatColor": "#3a8c5a", "emblem": "pockets", "emblemColor": "#2f6b45", "prop": "cash", "propColor": "#7ac88a", "ex": ["apron:#2f6b45"]}),
};

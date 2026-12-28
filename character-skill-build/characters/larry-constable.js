// Larry Constable — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_constable',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Constable", "outfit": "shirt", "top": "#b8a06a", "trousers": "#6b5a34", "hat": "cap", "hatColor": "#2f4b7c", "emblem": "badge", "emblemColor": "#c9d2dc", "prop": "baton", "propColor": "#6b4a2e", "ex": ["boots:#2a2018"]}),
};

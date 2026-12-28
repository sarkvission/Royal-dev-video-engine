// Larry Gardener — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_gardener',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Gardener", "outfit": "tee", "top": "#3a8c5a", "trousers": "#5a4632", "hat": "cap", "hatColor": "#2f6b45", "emblem": "pockets", "emblemColor": "#2f6b45", "prop": "trowel", "propColor": "#8a97a5", "ex": ["apron:#2f6b45", "boots:#5a3a22"]}),
};

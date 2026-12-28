// Larry Inspector — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_inspector',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Inspector", "outfit": "shirt", "top": "#8a7a5a", "trousers": "#5a4f38", "hat": "policeCap", "hatColor": "#39445a", "emblem": "badge", "emblemColor": "#f2b33d", "prop": "magnifier", "propColor": "#8a5a2b", "ex": ["moustache", "boots:#2a2018"]}),
};

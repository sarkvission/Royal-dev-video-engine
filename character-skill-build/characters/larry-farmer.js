// Larry Farmer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_farmer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Farmer", "outfit": "plainCoat", "top": "#e9e1cb", "trousers": "#e6dcc0", "hat": "turban", "hatColor": "#f2ead6", "emblem": "scarf", "emblemColor": "#c0392b", "prop": "wheat", "propColor": "#f2c84a", "ex": ["moustache"]}),
};
